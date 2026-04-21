// Response from /dashboard/recruitment-process
// e.g. [{ avg_Interview: 2.94, avg_checklist_with_upload: 5.11, ... }]
export type IRecruitmentProcessResponse = Record<string, number | string | null>[];
