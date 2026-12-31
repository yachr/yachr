import { ITableRow } from './tableRow';

/** Cucumber.js serializes a step argument as a data table or a doc string. */
export type IStepArgument = { rows: ITableRow[] } | { content: string; line: number };
