# Hiring Program - Business Requirements

> **Purpose:** Extracted business rules for field visibility, option management, and conditional logic from the Hiring Program feature.

---

## Table of Contents

1. [Field Visibility Rules](#1-field-visibility-rules)
2. [Option Reset & Set Conditions](#2-option-reset--set-conditions)
3. [Option Values Reference](#3-option-values-reference)
4. [Field Dependencies & Cascading Logic](#4-field-dependencies--cascading-logic)

---

## 1. Field Visibility Rules

### 1.1 Main Form Fields

| Field | Show When | Hide When |
|-------|-----------|-----------|
| **English Name** | Always | Never |
| **Arabic Name** | Always | Never |
| **Internal Hiring** | Always | Never |
| **Stage Template** | `stage_templates_enabled` website setting is `true` | `stage_templates_enabled` is `false` |

### 1.2 Matching Formula Fields

| Field | Show When | Hide When |
|-------|-----------|-----------|
| **Candidate Field (Jobseeker Field)** | Always (within formula row) | Never |
| **Sub-field** | Selected candidate field type is `COMPOSITE` | Selected candidate field type is NOT `COMPOSITE` |
| **Relation** | Always (within formula row) | Never |
| **Is Internal Data Hub** (checkbox) | Always (within formula row) | Never |
| **Is Relative** (checkbox) | Selected field type is `DATE` | Selected field type is NOT `DATE` |
| **Compare from Job Post** (checkbox) | Relation is NOT `$hasValue` | Relation is `$hasValue` |
| **Comparison Values** | Relation is NOT `$hasValue` AND `compare_from_job_post` is `false` | Relation is `$hasValue` OR `compare_from_job_post` is `true` |
| **Job Post Dropdown** | `compare_from_job_post` is `true` | `compare_from_job_post` is `false` |
| **Salary Scale Level** | `jobpost_dropdown` value is `extra_details.salary_scale_units` | `jobpost_dropdown` value is NOT `extra_details.salary_scale_units` |
| **Comparison Order** | `jobpost_dropdown` value is `extra_details.salary_scale_units` | `jobpost_dropdown` value is NOT `extra_details.salary_scale_units` |
| **Is Job Level Related** (checkbox) | Salary Scale Level is selected | Salary Scale Level is NOT selected |
| **Job Level Mismatch Comparison Order** | `is_job_level_related` is checked AND Salary Scale is selected | `is_job_level_related` is NOT checked |

---

## 2. Option Reset & Set Conditions

### 2.1 Relation Dropdown Options

| Condition | Options Reset To | Option Values |
|-----------|------------------|---------------|
| Selected field has `validations.isFloat = true` (Number) | ALL relations | `<`, `>`, `=`, `>=`, `<=`, `$hasValue` |
| Selected field type is `DATE` | ALL relations | `<`, `>`, `=`, `>=`, `<=`, `$hasValue` |
| Selected field type is `DROPDOWN_VALUES` with `dropdown_values_key` = `EDUCATION_LEVELS` | ALL relations | `<`, `>`, `=`, `>=`, `<=`, `$hasValue` |
| Selected field type is `DROPDOWN_VALUES` with `dropdown_values_key` = `EXPERIENCE_LEVELS` | ALL relations | `<`, `>`, `=`, `>=`, `<=`, `$hasValue` |
| Selected field type is `DROPDOWN_VALUES` with `config.with_order = true` | ALL relations | `<`, `>`, `=`, `>=`, `<=`, `$hasValue` |
| Any other field type | LIMITED relations | `=`, `$hasValue` |

### 2.2 Sub-field Validation

| Condition | Validation State | Required |
|-----------|------------------|----------|
| Relation is `$hasValue` | Validators cleared | Optional |
| Relation is NOT `$hasValue` | Validators set | Required |

### 2.3 Comparison Values Input Behavior

| Condition | Input Behavior | Options/Values |
|-----------|----------------|----------------|
| Field type is `DROPDOWN` or `DROPDOWN_VALUES` | Shows predefined options dropdown | Options from the selected dropdown field |
| Field type is any other type | Free-form tag input | `addTag: true` (user can type custom values) |
| Relation is `$hasValue` | Input is hidden | N/A |
| `compare_from_job_post` is `true` | Static input is hidden | Job post field dropdown shown instead |

### 2.4 Candidate Field Selection Reset

| When Candidate Field Changes | Fields Reset |
|------------------------------|--------------|
| New field is `COMPOSITE` | Sub-field dropdown shown, `selectedJobseekerFieldInput` cleared |
| New field is NOT `COMPOSITE` | Sub-field dropdown hidden, `selectedJobseekerFieldInput` = selected field |
| Any change | Relation options recalculated, Comparison values input rebuilt |

---

## 3. Option Values Reference

### 3.1 Internal Hiring Type Options

| Value | Label Key | Display Text |
|-------|-----------|--------------|
| `yes` | `settings.hiring_program.yes` | Yes (Internal hiring only) |
| `no` | `settings.hiring_program.no` | No (External hiring only) |
| `both` | `settings.hiring_program.both` | Both (Internal and external) |

### 3.2 Relation Options

#### All Relations (for Numbers, Dates, Ordered Dropdowns)

| ID | Symbol | Description |
|----|--------|-------------|
| `$lt` | `<` | Less than |
| `$gt` | `>` | Greater than |
| `$eq` | `=` | Equal to |
| `$gte` | `>=` | Greater than or equal |
| `$lte` | `<=` | Less than or equal |
| `$hasValue` | Has Value | Checks if field has any value |

#### Limited Relations (for Other Field Types)

| ID | Symbol | Description |
|----|--------|-------------|
| `$eq` | `=` | Equal to |
| `$hasValue` | Has Value | Checks if field has any value |

### 3.3 Compare with Job Post Options

| ID | Label Key | Field Path Prefix | Full Path |
|----|-----------|-------------------|-----------|
| `minimum_education` | `settings.dropdown_values.minimum_education` | `extra_details.` | `extra_details.minimum_education` |
| `years_of_experience_from` | `fields_list.years_of_experience_from` | `extra_details.` | `extra_details.years_of_experience_from` |
| `years_of_experience_to` | `fields_list.years_of_experience_to` | `extra_details.` | `extra_details.years_of_experience_to` |
| `salary_scale_units` | `man_power_plan.salary_scale_units` | (none) | `salary_scale_units` |

### 3.4 Status Filter Options (List View)

| Value | Description |
|-------|-------------|
| `active` | Show active (non-deleted) hiring programs |
| `deleted` | Show soft-deleted hiring programs |

---

## 4. Field Dependencies & Cascading Logic

### 4.1 Candidate Field Selection Cascade

```
User selects Candidate Field
    │
    ├─► If field type is COMPOSITE:
    │       ├─► Show Sub-field dropdown
    │       ├─► Clear selectedJobseekerFieldInput
    │       └─► Wait for sub-field selection
    │
    └─► If field type is NOT COMPOSITE:
            ├─► Hide Sub-field dropdown
            ├─► Set selectedJobseekerFieldInput = selected field
            └─► Trigger: changeInputsDependingOnMatchingFormula()
```

### 4.2 Sub-field Selection Cascade

```
User selects Sub-field (for COMPOSITE fields)
    │
    └─► Trigger: changeInputsDependingOnMatchingFormula()
            ├─► Recalculate relation options based on sub-field type
            ├─► Rebuild comparison values input
            └─► Show/hide Is Relative checkbox (if DATE type)
```

### 4.3 Relation Selection Cascade

```
User selects Relation
    │
    ├─► If relation is $hasValue:
    │       ├─► Hide Comparison Values input
    │       ├─► Hide Compare from Job Post checkbox
    │       ├─► Set Sub-field validation to optional
    │       └─► Clear comparison value validators
    │
    └─► If relation is NOT $hasValue:
            ├─► Show Comparison Values input (if compare_from_job_post is false)
            ├─► Show Compare from Job Post checkbox
            ├─► Set Sub-field validation to required
            └─► Set comparison value validators
```

### 4.4 Compare from Job Post Cascade

```
User toggles Compare from Job Post checkbox
    │
    ├─► If enabled (true):
    │       ├─► Hide Comparison Values static input
    │       ├─► Show Job Post Dropdown
    │       └─► Wait for job post field selection
    │
    └─► If disabled (false):
            ├─► Show Comparison Values static input
            └─► Hide Job Post Dropdown
```

### 4.5 Job Post Dropdown Selection Cascade

```
User selects Job Post Field
    │
    ├─► If selected is 'salary_scale_units':
    │       ├─► Show Salary Scale Level dropdown
    │       ├─► Show Comparison Order input
    │       └─► Enable Is Job Level Related checkbox option
    │
    └─► If selected is NOT 'salary_scale_units':
            ├─► Hide Salary Scale Level dropdown
            ├─► Hide Comparison Order input
            └─► Hide Is Job Level Related checkbox
```

### 4.6 Is Job Level Related Cascade

```
User toggles Is Job Level Related checkbox
    │
    ├─► If enabled (true) AND Salary Scale is selected:
    │       └─► Show Job Level Mismatch Comparison Order input
    │
    └─► If disabled (false):
            └─► Hide Job Level Mismatch Comparison Order input
```

---

## 5. Form Reset Triggers Summary

| Trigger Event | Fields/Options Affected |
|---------------|------------------------|
| Candidate Field changes | Sub-field visibility, Relation options, Comparison values, Is Relative visibility |
| Sub-field changes | Relation options, Comparison values |
| Relation changes | Comparison values visibility, Sub-field validation, Compare from Job Post visibility |
| Compare from Job Post toggles | Comparison values visibility, Job Post dropdown visibility |
| Job Post dropdown changes | Salary Scale Level visibility, Comparison Order visibility, Is Job Level Related visibility |
| Is Job Level Related toggles | Job Level Mismatch Comparison Order visibility |

---

## 6. Validation Requirements Summary

| Field | Validation | Condition |
|-------|------------|-----------|
| English Name | Required | Always |
| Arabic Name | Required | Always |
| Internal Hiring | Required | Always |
| Stage Template | Optional | When visible |
| Candidate Field | Required | Per formula row |
| Sub-field | Required | When visible AND relation is NOT `$hasValue` |
| Sub-field | Optional | When visible AND relation is `$hasValue` |
| Relation | Required | Per formula row |
| Comparison Values | Required | When visible |
| Job Post Dropdown | Required | When visible |
| Salary Scale Level | Required | When visible |
| Comparison Order | Required | When visible |

