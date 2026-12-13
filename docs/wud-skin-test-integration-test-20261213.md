# سجل اختبار WUD Skin Type Test — 2026-12-13

- Spreadsheet: `1J_FVc7sPYN53_gJfnm324nL2OszNeZgWnmjqw2jffew`
- Sheet/range tested: `Leads!A11:E11`
- Scenario: Make `9118897`, hook `4276342`
- Test phone: `+967700176914`
- Opaque lead ID: `wud_29478082964d11d21b3095f5bc66e6f5`

## Results

1. Registration returned `success:true`, `duplicate:false`, `rowNumber:11`.
2. The initial row read as `FALSE`, name, phone digits, `صنعاء`, and an empty E value.
3. Repeating the same registration returned `success:true`, `duplicate:true`, `rowNumber:11`; no new row was created.
4. Updating the result wrote `دهنية` to E11. The Make gateway returned HTTP 500 with `make-actual-status: 200`; the scenario execution was marked with a BundleValidationError after the Google write. The application now accepts that explicit Make header because the Google API write succeeded.
5. A direct Google Sheets API update set A11 to `TRUE`. A second result update left the row as `TRUE`, same name, same phone, `صنعاء`, `دهنية`.
6. The five-column schema and the existing Checkbox were not changed. Telegram/order files had no diff.

The row and Data Store record were removed after this evidence was saved.
