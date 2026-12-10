import { access, readFile } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lessonKey } from '../src/course-catalog.mjs';
import { validateReadingPractice } from '../src/reading-practice.mjs';
import { checkCourseBoot } from './build-course-boot.mjs';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const required={
  vocabulary:['id','schoolYear','book','lesson','kana','meaningZh','source'],
  grammar:['id','schoolYear','book','lesson','sourceOrder','pattern','source'],
  reference:['id','schoolYear','book','lesson','title','type','source']
};
const allowedBooks=new Set(['初級 I','初級 II','中級 I','中級 II']);
const fail=message=>{throw new Error(message);};
const readJson=async path=>{try{return JSON.parse(await readFile(path,'utf8'));}catch(error){fail(`${path}: ${error.message}`);}};
const present=value=>value!==undefined&&value!==null&&value!=='';
const nonEmptyText=value=>typeof value==='string'&&present(value.trim());
const validateOptionalText=(value,label)=>{
  if(!nonEmptyText(value))fail(`${label} must be a non-empty string when present.`);
};
const validateOptionalNotes=(value,label)=>{
  if(typeof value==='string'){validateOptionalText(value,label);return;}
  if(!Array.isArray(value)||value.some(note=>!nonEmptyText(note)))fail(`${label} must be a non-empty string or an array of non-empty strings when present.`);
};
const validateGrammarSourceText=(value,label,item)=>{
  if(!nonEmptyText(value))return;
  let structuralText=String(value);
  const ignoredParts=[item.meaningZh,item.explanationZh,...(Array.isArray(item.notes)?item.notes:[item.notes])];
  for(const part of ignoredParts)if(nonEmptyText(part))structuralText=structuralText.replace(part,'');
  const headings=structuralText.match(/(?:^|\n)\s*\d+[．.]\s*/g)||[];
  if(headings.length>1)fail(`${label} sourceText contains more than one numbered grammar heading.`);
};
const validateGrammarNotes=(value,label)=>{
  if(value===undefined)return;
  validateOptionalNotes(value,label);
  const notes=Array.isArray(value)?value:[value];
  if(notes.some(note=>/(?:^|\n)\s*例：/.test(note)))fail(`${label} must not include source example blocks.`);
};
const validateGrammarExample=(example,label,{allowEmptyZh=false}={})=>{
  if(!example||typeof example!=='object'||Array.isArray(example))fail(`${label} must be an object.`);
  if(!nonEmptyText(example.ja))fail(`${label} ja must be a non-empty string.`);
  if(typeof example.zh!=='string'||(!allowEmptyZh&&!nonEmptyText(example.zh)))fail(`${label} zh must be ${allowEmptyZh?'a string':'a non-empty string'}.`);
  if(/^\s*(?:解説：|注意：)/.test(example.ja))fail(`${label} ja starts with source metadata instead of an example.`);
  if(/(?:[）)]\s*\d+|(?:^|\n)\s*\d+[．.])/.test(example.zh))fail(`${label} zh contains a likely parser fragment.`);
};
const validateGrammarExamples=(examples,label,options={})=>{
  if(!Array.isArray(examples)||!examples.length)fail(`${label} must be a non-empty array.`);
  examples.forEach((example,index)=>validateGrammarExample(example,`${label.slice(0,-1)} ${index+1}`,options));
  return examples.length;
};
const validateGrammarSubpattern=(subpattern,label)=>{
  if(!subpattern||typeof subpattern!=='object'||Array.isArray(subpattern))fail(`${label} must be an object.`);
  if('pattern' in subpattern){
    if(!nonEmptyText(subpattern.pattern))fail(`${label} pattern must be a non-empty string.`);
    for(const field of ['meaningZh','explanationZh'])if(field in subpattern)validateOptionalText(subpattern[field],`${label} ${field}`);
    validateGrammarNotes(subpattern.notes,`${label} notes`);
    if('table' in subpattern&&(!Array.isArray(subpattern.table)||!subpattern.table.length))fail(`${label} table must be a non-empty array when present.`);
    return 'examples' in subpattern?validateGrammarExamples(subpattern.examples,`${label} examples`,{allowEmptyZh:true}):0;
  }
  if(!nonEmptyText(subpattern.title))fail(`${label} title must be a non-empty string.`);
  if('explanationZh' in subpattern)validateOptionalText(subpattern.explanationZh,`${label} explanationZh`);
  validateGrammarNotes(subpattern.notes,`${label} notes`);
  let exampleCount=0;
  if('examples' in subpattern)exampleCount+=validateGrammarExamples(subpattern.examples,`${label} examples`,{allowEmptyZh:true});
  if('children' in subpattern){
    if(!Array.isArray(subpattern.children)||!subpattern.children.length)fail(`${label} children must be a non-empty array when present.`);
    exampleCount+=subpattern.children.reduce((count,child,index)=>count+validateGrammarSubpattern(child,`${label} child ${index+1}`),0);
  }
  if(!exampleCount)fail(`${label} must contain examples or children with examples.`);
  return exampleCount;
};
const bannedSourceFields=new Set(['driveFileId','fileName','driveUrl','googleDriveUrl']);
const validatePublicValue=(value,label)=>{
  if(typeof value==='string'){
    if(/(?:drive|docs)\.google\.com/i.test(value))fail(`${label} contains a private Google URL.`);
    return;
  }
  if(Array.isArray(value)){value.forEach((entry,index)=>validatePublicValue(entry,`${label}[${index}]`));return;}
  if(!value||typeof value!=='object')return;
  for(const [key,entry] of Object.entries(value)){
    if(bannedSourceFields.has(key))fail(`${label} contains banned public provenance field: ${key}.`);
    validatePublicValue(entry,`${label}.${key}`);
  }
};
const validateSource=(source,label)=>{
  if(!source||typeof source!=='object'||Array.isArray(source))fail(`${label} source must be a non-array object.`);
  if(!nonEmptyText(source.type))fail(`${label} source.type is required.`);
  if(source.type==='school_pdf'){
    if(!nonEmptyText(source.filename))fail(`${label} school_pdf source.filename is required.`);
    if('page' in source&&(!Number.isInteger(source.page)||source.page<1))fail(`${label} school_pdf source.page must be a positive integer when present.`);
  }
  validatePublicValue(source,`${label} source`);
};

const manifestPath=resolve(root,'data','manifest.json');
const manifest=await readJson(manifestPath);
if(!manifest||!Array.isArray(manifest.lessons))fail('data/manifest.json must contain a lessons array.');
validatePublicValue(manifest,'data/manifest.json');

const ids=new Set();
const manifestLessons=new Set();
let itemCount=0;
for(const [lessonIndex,lesson] of manifest.lessons.entries()){
  const label=`manifest lesson ${lessonIndex+1}`;
  for(const field of ['schoolYear','book','lesson'])if(!present(lesson?.[field]))fail(`${label} is missing ${field}.`);
  if(!Number.isInteger(lesson.schoolYear)||lesson.schoolYear<1||lesson.schoolYear>5)fail(`${label} schoolYear must be an integer from 1 to 5.`);
  if(!Number.isInteger(lesson.lesson)||lesson.lesson<1)fail(`${label} lesson must be a positive integer.`);
  if(!allowedBooks.has(lesson.book))fail(`${label} has unsupported book: ${lesson.book}`);
  const manifestKey=`${lesson.schoolYear}|${lesson.book}|${lesson.lesson}`;
  if(manifestLessons.has(manifestKey))fail(`${label} duplicates manifest metadata: Year ${lesson.schoolYear}, ${lesson.book}, Lesson ${lesson.lesson}.`);
  manifestLessons.add(manifestKey);
  if(!present(lesson.vocabulary)&&!present(lesson.grammar))fail(`${label} must reference vocabulary or grammar data.`);
  if(lesson.schoolYear<=4){
    const key=lessonKey(lesson);
    if(lesson.reading!==`./data/reading/${key}.json`)fail(`${label} must reference its original reading exercise.`);
    const reading=await readJson(resolve(root,lesson.reading));
    if(!validateReadingPractice(reading,key))fail(`${label} has invalid original reading text or questions.`);
    validatePublicValue(reading,`${label} reading`);
  }
  for(const type of ['vocabulary','grammar','reference']){
    if(!present(lesson[type]))continue;
    if(typeof lesson[type]!=='string')fail(`${label} ${type} path must be a string.`);
    const relativePath=lesson[type].replace(/^\.\//,'');
    const filePath=resolve(root,relativePath);
    const repositoryRelative=relative(root,filePath);
    if(isAbsolute(repositoryRelative)||repositoryRelative.startsWith('..'))fail(`${label} ${type} path must stay inside the repository.`);
    try{await access(filePath);}catch{fail(`${label} references missing file: ${lesson[type]}`);}
    const items=await readJson(filePath);
    if(!Array.isArray(items))fail(`${lesson[type]} must contain a JSON array.`);
    for(const [itemIndex,item] of items.entries()){
      const itemLabel=`${lesson[type]} item ${itemIndex+1}`;
      for(const field of required[type])if(!present(item?.[field]))fail(`${itemLabel} is missing ${field}.`);
      validateSource(item.source,itemLabel);
      validatePublicValue(item,itemLabel);
      if(type==='grammar'&&item.sourceOrder!==itemIndex+1)fail(`${itemLabel} sourceOrder must be ${itemIndex+1} to match its PDF order.`);
      if(type==='grammar'){
        for(const field of ['meaningZh','explanationZh'])if(field in item)validateOptionalText(item[field],`${itemLabel} ${field}`);
        validateGrammarSourceText(item.sourceText,`${itemLabel}`,item);
        validateGrammarNotes(item.notes,`${itemLabel} notes`);
        let nestedExampleCount=0;
        if('subpatterns' in item){
          if(!Array.isArray(item.subpatterns)||!item.subpatterns.length)fail(`${itemLabel} subpatterns must be a non-empty array when present.`);
          nestedExampleCount=item.subpatterns.reduce((count,subpattern,index)=>count+validateGrammarSubpattern(subpattern,`${itemLabel} subpattern ${index+1}`),0);
        }
        if('examples' in item){
          if(!Array.isArray(item.examples)||(!item.examples.length&&!nestedExampleCount))fail(`${itemLabel} examples must be a non-empty array unless subpatterns contain examples.`);
          item.examples.forEach((example,exampleIndex)=>validateGrammarExample(example,`${itemLabel} example ${exampleIndex+1}`));
        }
        if('supplementary' in item){
          if(!item.supplementary||Array.isArray(item.supplementary)||typeof item.supplementary!=='object')fail(`${itemLabel} supplementary must be an object when present.`);
          if(item.supplementary.contentSource!=='ai_derived')fail(`${itemLabel} supplementary.contentSource must be ai_derived.`);
          const supplementaryFields=Object.entries(item.supplementary).filter(([key])=>key!=='contentSource');
          if(!supplementaryFields.length)fail(`${itemLabel} supplementary must contain derived content.`);
          for(const [field,value] of supplementaryFields){
            if(field==='notes')validateOptionalNotes(value,`${itemLabel} supplementary.${field}`);
            else validateOptionalText(value,`${itemLabel} supplementary.${field}`);
          }
        }
      }
      if(type==='reference'){
        if(item.type!=='reference')fail(`${itemLabel} type must be reference.`);
        if('table' in item&&(!Array.isArray(item.table)||!item.table.length))fail(`${itemLabel} table must be a non-empty array when present.`);
        if('sections' in item){
          if(!Array.isArray(item.sections)||!item.sections.length)fail(`${itemLabel} sections must be a non-empty array when present.`);
          item.sections.forEach((section,sectionIndex)=>{
            if(!section||typeof section!=='object'||!nonEmptyText(section.title)||!Array.isArray(section.table)||!section.table.length)fail(`${itemLabel} section ${sectionIndex+1} must have a title and non-empty table.`);
          });
        }
      }
      if(item.schoolYear!==lesson.schoolYear||item.book!==lesson.book||item.lesson!==lesson.lesson)fail(`${itemLabel} metadata does not match its manifest lesson.`);
      if(ids.has(item.id))fail(`${itemLabel} has duplicate id: ${item.id}`);
      ids.add(item.id);itemCount++;
    }
  }
}

await checkCourseBoot();
console.log(`Data validation passed: ${manifest.lessons.length} lesson(s), ${itemCount} item(s), ${ids.size} unique id(s).`);
