export type PolicyBlock = { p: string } | { list: string[] };
export type PolicySection = { id: string; title: string; blocks: PolicyBlock[] };
export type PolicyDoc = { title: string; effective: string; intro: string; sections: PolicySection[] };
