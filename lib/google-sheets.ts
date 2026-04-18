import { google } from "googleapis";

import type { HtmlExample } from "@/types/html-example";

function hasSheetsCredentials() {
  return Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY &&
      process.env.GOOGLE_SPREADSHEET_ID,
  );
}

function escapeSheetTitle(title: string) {
  return `'${title.replace(/'/g, "''")}'`;
}

/**
 * Reads rows from the configured spreadsheet.
 * Columns: A = 직군, B = 과제명, C = HTML (header row assumed on row 1; data from A2).
 */
export async function fetchExamplesFromSheet(): Promise<HtmlExample[]> {
  if (!hasSheetsCredentials()) return [];

  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!;
  const key = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY!.replace(
    /\\n/g,
    "\n",
  );
  const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID!;

  const range =
    process.env.GOOGLE_SHEET_RANGE?.trim() ||
    `${escapeSheetTitle(process.env.GOOGLE_SHEET_TAB || "완성 예시")}!A2:C`;

  const auth = new google.auth.JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const { data } = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range,
  });

  const rows = data.values ?? [];
  const examples: HtmlExample[] = [];

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const sheetRow = i + 2;
    const role = String(row[0] ?? "").trim();
    const title = String(row[1] ?? "").trim();
    const html = String(row[2] ?? "").trim();
    if (!title || !html) continue;

    examples.push({
      id: `row-${sheetRow}`,
      title,
      description: role || "직군 미입력",
      html,
      prompt:
        "이 예시는 스프레드시트의 완성 예시 시트에서 가져온 HTML입니다. (프롬프트 열은 시트에 없습니다.)",
    });
  }

  return examples;
}

export { hasSheetsCredentials };
