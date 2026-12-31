export const CONFIG={
 "name": "LLM Foundations Lab",
 "repo": "llm-foundations-lab",
 "tag": "Learn how LLMs work by playing with them",
 "live": "https://llmlab.productbyronee.me/",
 "fields": [
  {
   "k": "text",
   "l": "Sample sentence",
   "t": "select",
   "mn": 0,
   "mx": 100,
   "st": 1,
   "d": "The cat sat down",
   "u": "",
   "o": [
    "The cat sat down",
    "AI agents use tools",
    "RAG retrieves facts first"
   ]
  },
  {
   "k": "temperature",
   "l": "Temperature",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 40,
   "u": 50,
   "o": []
  },
  {
   "k": "chunks",
   "l": "RAG chunks retrieved",
   "t": "number",
   "mn": 1,
   "mx": 10,
   "st": 1,
   "d": 4,
   "u": "",
   "o": []
  },
  {
   "k": "context",
   "l": "Context used",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 55,
   "u": "%",
   "o": []
  },
  {
   "k": "confidence",
   "l": "Your confidence",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 50,
   "u": 50,
   "o": []
  },
  {
   "k": "goal",
   "l": "Learning goal",
   "t": "select",
   "mn": 0,
   "mx": 100,
   "st": 1,
   "d": "product",
   "u": "",
   "o": [
    "product",
    "engineering",
    "interview",
    "leadership"
   ]
  }
 ],
 "defaults": {
  "text": "The cat sat down",
  "temperature": 40,
  "chunks": 4,
  "context": 55,
  "confidence": 50,
  "goal": "product"
 },
 "chips": [
  "tokenisation",
  "embeddings",
  "attention",
  "RAG",
  "temperature",
  "hallucination"
 ]
}
export function clamp(x,lo,hi){const n=Number(x);return Math.min(hi,Math.max(lo,Number.isFinite(n)?n:lo))}
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) { return clamp(value, min, max); }
// Every field is limited to its stated range, itself inside 0 to 1,000,000,
// and the limit is reported in notes instead of silently changing a score.
export function sanitizeValues(input) {
  const src = input && typeof input === "object" ? input : {};
  const values = {}, notes = [];
  for (const f of CONFIG.fields) {
    if (f.t === "select") { values[f.k] = f.o.includes(src[f.k]) ? src[f.k] : f.d; continue; }
    const raw = Number(src[f.k]);
    const used = Number.isFinite(raw) ? clamp(raw, Math.max(0, f.mn), Math.min(MAX_INPUT, f.mx)) : f.d;
    values[f.k] = used;
    if (!Number.isFinite(raw) || raw !== used)
      notes.push(`${f.l} was limited to ${used} (allowed ${f.mn} to ${Math.min(MAX_INPUT, f.mx)} in this planner).`);
  }
  return { values, notes };
}
function computeRaw(v){
const toks=v.text.split(' ');const score=Math.round(clamp(50+v.confidence*.3+v.chunks*2-Math.abs(v.temperature-40)*.2,5,98));
const rows=toks.map((t,i)=>['Token '+(i+1),t,'id '+(1000+i*137),i===toks.length-1?'Next-token prediction':'Embedding vector']);
const recs=['Tokens are pieces of text, embeddings carry meaning, attention weighs context.','RAG retrieves before answering, citations prove grounding.','Temperature trades creativity against consistency.'];
return {score,verdict:'Concept clarity '+score+'/100',kpis:[['Tokens',toks.length],['Chunks',v.chunks],['Temperature',(v.temperature/100).toFixed(2)]],series:toks.map((t,i)=>[t,40+((i*23)%55)]),rows,recs}
}

export function compute(input) {
  const { values, notes } = sanitizeValues(input);
  const r = computeRaw(values);
  return { ...r, values, notes, score: clampNumber(r.score, 0, 100) };
}
