#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditFilterQueryDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-filter-query-doctor

Audit API filter/query docs for syntax, operators, allowed fields, types, encoding, examples, logical composition, pagination, errors, performance, security, and SDK builders.

Usage:\n  api-filter-query-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditFilterQueryDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-filter-query-doctor: ${e.message}`);process.exit(2)}
