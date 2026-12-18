# Design

**Sample project: Data Dashboard**

Optional guidance. The [Foundation](FOUNDATIONS.md) sets the purpose and constraints. The design explains how the CSV becomes a filtered summary and how to check the result. The [Roadmap](ROADMAP.md) orders delivery.

## Architecture and interfaces

| Component | Responsibility | Handoff |
|---|---|---|
| Data intake and storage | Accept an approved CSV. Validate required columns, dates and categories. Store the validated dataset with its source and publish it as one version. | A versioned dataset or an import error |
| Backend API | Apply access checks and accept a date range and category. Calculate the total and daily counts from one published version. | Total, daily counts, dataset version and refresh time |
| Browser frontend | Let the user choose the date range and category. Show the API’s total and plot its daily counts with matching filters. | A filterable view with loading, empty and error states |
| Operational Studio | Inspect import status, validation failures and evidence for a run. Authorized operators can retry a failed import. | Run evidence and recovery actions linked from the Operating Map |

## One end-to-end slice

Load the synthetic CSV and open the product dashboard. Choose a date range and category. The browser chart and total use the same API response, and the dataset version is visible. Studio shows whether the import ran and why a row or file failed validation. The product dashboard displays the published summary.

### Summary reconciliation runbook

1. Use this version of the fictional fixture. Filter for `books` from January 2 through January 3, inclusive.

    ```sh
    python3 - <<'PY'
    from collections import Counter
    from csv import DictReader

    fixture = [
        "date,category",
        "2026-01-02,books",
        "2026-01-02,books",
        "2026-01-02,games",
        "2026-01-03,books",
        "2026-01-04,books",
    ]
    daily = Counter(
        row["date"] for row in DictReader(fixture)
        if row["category"] == "books" and "2026-01-02" <= row["date"] <= "2026-01-03"
    )
    print(sum(daily.values()), dict(sorted(daily.items())))
    PY
    ```

2. The expected total is 3. The expected daily counts are 2 on January 2 and 1 on January 3.
3. The independent reviewer counts those rows by hand and checks that the API and browser report the same counts for this dataset version and these filters. The game row and the January 4 row check both exclusions.

## Choices and validation

1. Compare total and daily counts against independently calculated fixture results. Include a selection with no matches so the browser can distinguish an empty result from an error.
2. Reject malformed input before publication. Retry an interrupted import and verify that the previous version remains readable and validated rows are counted once.
3. Confirm that an unauthorized caller cannot read the dataset or retry an import. Record input version, expected counts, observed counts and limits in the work evidence.
