# Google Spreadsheet Data Format

Your Google Spreadsheet should have the following columns:

| Column Name | Type | Required | Description | Example |
|------------|------|----------|-------------|---------|
| `Masjid Name:` | string | Yes | Name of the masjid/mosque | `North Alabama Islamic Society` |
| `City:` | string | Yes | City name | `Madison` |
| `State:` | string | Yes | State abbreviation | `AL` |
| `Latitude` | number | Yes | Latitude coordinate | `34.67940521` |
| `Longitude` | number | Yes | Longitude coordinate | `-86.75708008` |
| `Chapter Managed by:` | string | No | Managing organization | `MAS Alabama` |
| `Address:` | string | No | Full address | `105 W Dublin Dr, Madison, AL 35758` |
| `Website` | string | No | Website URL | `http://www.madisonmasjid.com/` |
| `Mosque` | string | No | TRUE/FALSE indicator | `TRUE` |
| `School` | string | No | TRUE/FALSE indicator | `FALSE` |

## Example Spreadsheet Structure

```
| Chapter Managed by: | Website                          | Masjid Name:                    | City:    | State: | Address:                              | Latitude    | Longitude      | Mosque | School |
|---------------------|----------------------------------|---------------------------------|----------|--------|---------------------------------------|-------------|----------------|--------|--------|
| MAS Alabama         | http://www.madisonmasjid.com/    | North Alabama Islamic Society   | Madison  | AL     | 105 W Dublin Dr, Madison, AL 35758    | 34.67940521 | -86.75708008   | TRUE   | FALSE  |
| MAS Arizona         | https://www.facebook.com/...     | MAS Masjid Es-Salaam           | Chandler | AZ     | 1071 N Alma School Rd, Chandler, AZ   | 33.3216783  | -111.8586716   | TRUE   | FALSE  |
```

## Important Notes

1. **Column Names**: Must match exactly (case-sensitive, including colons)
2. **First Row**: Should contain the column headers
3. **Required Columns**: At minimum, you need `Masjid Name:`, `Latitude`, `Longitude`
4. **Coordinates**: Use decimal format (e.g., `33.7490`, not degrees/minutes/seconds)
5. **Publishing**: Make sure your spreadsheet is "Published to the web" via File → Share → Publish to web

## Data Mapping

The app maps your columns as follows:
- `Masjid Name:` → Marker title and popup heading
- `City:` + `State:` → Location display
- `Chapter Managed by:` → "Managed by" field in popup
- `Address:` → Address description in popup
- `Website` → Link button in popup
- `Latitude` + `Longitude` → Map marker position

## Testing Your Spreadsheet

The app will:
- Show a loading spinner while fetching data
- Display an error message if the data can't be loaded
- Automatically fit the map to show all masjid locations
- Create unique IDs automatically for each location

