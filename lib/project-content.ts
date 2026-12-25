export type StoryBlock = { id: string; kind: 'text' | 'image' | 'pair'; heading: string; text: string; image: string; alt: string; secondImage: string; secondAlt: string; caption: string };
export type Project = { slug: string; name: string; type: string; scope: string; role: string; summary: string; hero: string; heroAlt: string; accent: string; surface: string; website: string; order: number; blocks: StoryBlock[] };
export type ProjectRecord = { draft: Project; published: Project | null; revision: number };
export function newBlock(kind: StoryBlock['kind']): StoryBlock { return { id: crypto.randomUUID(), kind, heading: '', text: '', image: '', alt: '', secondImage: '', secondAlt: '', caption: '' }; }
export const initialProjects: Project[] = [
 { slug:'systemic', name:'Systemic', type:'Design System Foundation', accent:'#3056d3',surface:'#edf1ff' },
 { slug:'getfound', name:'Getfound', type:'Event app', accent:'#df5d46',surface:'#fff0e8' },
 { slug:'note-app', name:'Note app', type:'Product design', accent:'#5f6b3a',surface:'#f0f1df' },
].map((p,i)=>({...p,order:i,scope:p.type,role:'Product Design',summary:'',hero:'',heroAlt:'',website:'',blocks:[]}));
export function safeImage(value: string) { return value === '' || /^\/images\/[a-zA-Z0-9_./-]+$/.test(value) || /^\/api\/media\/[a-zA-Z0-9.-]+$/.test(value) || /^https:\/\/[^\s]+$/.test(value); }
export function validateProject(value: unknown): Project {
 if (!value || typeof value !== 'object') throw new Error('Project content is required.');
 const p=value as Project;
 for (const key of ['slug','name','type','scope','role','summary','hero','heroAlt','accent','surface','website'] as const) if(typeof p[key] !== 'string') throw new Error(`Invalid ${key}.`);
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug) || p.slug.length>80 || !p.name.trim() || p.name.length>160) throw new Error('Enter a title and a valid URL slug.');
 if(!/^#[0-9a-f]{6}$/i.test(p.accent) || !/^#[0-9a-f]{6}$/i.test(p.surface)) throw new Error('Colors must use six-digit hex values.');
 if(!safeImage(p.hero) || (p.website && !/^https:\/\/[^\s]+$/.test(p.website))) throw new Error('Use an uploaded image or HTTPS URL.');
 if(p.hero && !p.heroAlt.trim()) throw new Error('Add a description for the hero image.');
 if(!Number.isInteger(p.order) || p.order<0 || p.order>9999 || !Array.isArray(p.blocks) || p.blocks.length>60) throw new Error('Invalid order or story sections.');
 const ids=new Set<string>();
 for(const b of p.blocks) {
  if(!b || !['text','image','pair'].includes(b.kind)) throw new Error('Invalid section type.');
  for(const k of ['id','heading','text','image','alt','secondImage','secondAlt','caption'] as const) if(typeof b[k]!=='string' || b[k].length>30000) throw new Error('Invalid section content.');
  if(ids.has(b.id)) throw new Error('Duplicate section.'); ids.add(b.id);
  if(!safeImage(b.image)||!safeImage(b.secondImage)) throw new Error('Invalid image URL.');
  if((b.image&&!b.alt.trim())||(b.secondImage&&!b.secondAlt.trim())) throw new Error('Add descriptions for your story images.');
 }
 if(JSON.stringify(p).length>200000) throw new Error('This project is too large.');
 return p;
}
