# Filter query syntax

List endpoints support a `filter` query parameter. Syntax is `field operator value`, with AND/OR logical composition and parentheses for grouping.

## Operators and fields

Supported operators: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `between`, `contains`, `starts_with`, `exists`, and `is_null`.

Filterable fields allowlist: `status`, `created_at`, `updated_at`, `email`, `total`, `plan`, and `workspace_id`. Unknown fields return an error.

Types include string, number, integer, boolean, enum, date, and datetime. Dates use ISO 8601 UTC format. Type coercion is strict.

## Encoding and examples

URL encode reserved characters, quotes, spaces, and parentheses.

```bash
curl 'https://api.example.com/v1/invoices?filter=status%20eq%20%22paid%22%20AND%20total%20gte%20100&limit=25&sort=-created_at'
```

```http
GET /v1/customers?filter=email%20contains%20%22example.com%22 HTTP/1.1
```

Filters keep the same query, sort, cursor, and pagination limit between pages.

## Errors

```json
{"error":{"code":"invalid_filter","message":"Unknown field: password","status":400}}
```

Invalid operator, unsupported_filter, unknown field, and invalid type errors return HTTP 400 or 422.

## Performance and security

Only indexed fields are allowed for high-cardinality filters. Contains/wildcard search may be slow and has limits/timeouts. The parser uses an allowlist and parameterized SQL to prevent SQL injection and NoSQL injection; input is sanitized and never concatenated.

Null/missing behavior: use `is_null`, `exists`, `not_exists`, and empty string comparisons explicitly. Text comparisons are case-insensitive by default using locale collation unless `case-sensitive` mode is requested.

Adding a new operator is backward compatible; removing fields or changing operator meaning is breaking and needs versioning/deprecation. SDK clients include a typed query builder.
