/**
 * عنوان الـ API الأساسي للمشروع.
 * يمكن تغييره من ملف .env.local عن طريق NEXT_PUBLIC_API_URL دون تعديل أي كود.
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ||
  "https://back-end-crm-project-3umz.vercel.app";
