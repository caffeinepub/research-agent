import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Source {
    url: string;
    title: string;
    snippet: string;
}
export interface ResearchQueryResponse {
    queryText: string;
    summary: string;
    timestamp: string;
    sources: Array<Source>;
}
export interface backendInterface {
    researchQuery(queryText: string, summary: string, sources: Array<Source>): Promise<ResearchQueryResponse>;
}
