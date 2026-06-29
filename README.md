# api-filter-query-doctor

A zero-dependency CLI that audits API filter/query documentation.

It checks filter syntax, operators, filterable fields, types, URL encoding, examples, logical AND/OR grouping, pagination/sorting interaction, invalid filter errors, performance/index limits, injection safety, null/empty behavior, case sensitivity, versioning, and SDK query builders.

## Quick start

```bash
npx api-filter-query-doctor docs/filtering.md
```

## Checks

- filter grammar and syntax
- supported operators
- allowed/filterable fields
- data types and coercion
- URL encoding and escaping
- curl/HTTP examples
- AND/OR/grouping behavior
- pagination and sorting interaction
- invalid filter errors
- performance/index limits
- injection prevention
- null/missing/empty behavior
- case sensitivity/collation
- versioning compatibility
- SDK query builder usage

## CI

```bash
api-filter-query-doctor docs/filtering.md --min-score 85
```

## License

MIT
