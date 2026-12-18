# Rowlight

**Match a paper row before copying its reading.** A small bilingual worksheet for students who lose their place when switching between a screen and a printed table.

[Open Rowlight](https://qhuynguyen0812-cyber.github.io/rowlight/) · [Download the files](https://github.com/qhuynguyen0812-cyber/rowlight/archive/refs/heads/main.zip)

![The student entered T-71, which belongs to row 4. Rowlight keeps the reading for row 3 hidden.](images/paper-first.png)

## One row on screen, all rows on paper

[Try the single-row view](https://qhuynguyen0812-cyber.github.io/rowlight/#one). The sample opens at row 3. The two similar labels T-17 and T-71 now appear on different steps. T-71 still fails the row 3 check. Select **Current row only** to switch views without losing your position, even halfway through checking a decimal. Select **Hide pending codes** as well if you want to read the label from paper.

While paused, the reminder still names the last marked row. When finished, the progress total and undo button remain. Printing includes every label and no readings. A checkpoint saves the complete sheet. The display setting stays in the tab and is excluded from the file.

**Thử một dòng.** Bật **Chỉ dòng hiện tại**, nhập T-17 rồi mở phần xem từng ký tự. Di chuyển đến dấu chấm. Đổi qua lại giữa hai cách xem, vị trí dấu chấm vẫn giữ nguyên. Nhấn Esc để che số đo. Phiếu in vẫn có đủ mã.

## Change the hint without starting over

Type **T-1** on the practice sheet and switch **Hide pending codes** on. The printed label is now your clue. Your three typed characters stay in the field. Add **7**. The value stays covered until you submit the code. If you already submitted **T-71**, changing the hint keeps both your entry and the row warning. Switching to a different worksheet still clears the field.

**Thử trên điện thoại.** Nhập **T-1**, bật **Ẩn mã chưa khớp** rồi gõ tiếp **7**. Số đo vẫn được che cho tới khi bạn kiểm tra mã.

## Keep a warning in your language

Enter **T-71** on row 3 and switch to **Tiếng Việt**. The warning now names both rows in Vietnamese. The reading stays covered. If you edit the code, the warning clears. Switching languages while typing never submits a code.

**Thử đổi ngôn ngữ.** Nhập T-71 ở dòng 3 rồi chuyển sang tiếng Việt. Cảnh báo vẫn chỉ rõ dòng 4 và dòng 3. Sửa mã rồi nhấn Enter để kiểm tra lại.

## Try an interruption

1. The sample starts on row 3. Enter **T-71**. The message points out the row mismatch. No reading is shown.
2. Enter **T-17** and check **18.6 mm**. Choose **Pause here** before marking it.
3. Check the last marked label **T-70**. Resume, enter **T-17** again and mark the reading only after writing it.
4. **Undo last row** brings you back if you marked too soon.

For a full exercise, choose **New or resume → Start practice from row 1**, then **Print blank sheet**. Choose **Hide pending codes** to read labels from paper without on-screen hints. Leave it off if you prefer a visual anchor.

### Tiếng Việt

Chọn **Tiếng Việt** ở đầu trang. Thử nhập **T-71** khi đang ở dòng 3. Ứng dụng báo nhầm dòng và giữ kín số đo. Nhập **T-17**, chọn **Tạm dừng**, rồi tiếp tục để kiểm lại mã. Muốn in phiếu từ đầu, chọn **Tạo hoặc mở lại → Luyện từ dòng 1 → In phiếu trống**. Tệp tải xuống chứa toàn bộ số đo ở dạng văn bản. Hãy giữ tệp riêng.

## Why the dot in 18.6 matters

Type **T-17** in the practice sheet. Choose **One character at a time**. Two taps on **Next** land on the point in **18.6 mm**. Two more reach the space. The highlight moves inside the original reading. The enlarged character below has a position and a short label, including the case of ASCII letters in units. The original text stays intact. Use the slider or the arrow, Home and End keys while the slider has focus.

Switch languages at the decimal point. The cursor stays in position. **Cover & check my copy**, Escape and leaving the visible tab clear the character view. Matching the row again shows the whole reading first. Only the usual confirmation advances the sheet.

**Thử bằng tiếng Việt.** Nhập **T-17** rồi bấm **Xem từng ký tự**. Nhấn **Sau** hai lần để đến dấu chấm, thêm hai lần để thấy khoảng trắng. Thử số đo **0,30 mL** trên phiếu riêng và chú ý chữ thường m, chữ hoa L. Phóng to từng ký tự không tự đánh dấu dòng.

The optional aid uses the browser's built-in `Intl.Segmenter` to keep combined characters together. The stepper exposes the position and symbol through accessible text. No speech service or network request is used. Browsers without the API keep the original whole-reading view.

## Find a copying error without showing the answer

Match **T-17**, choose **Cover & check my copy**, then type **16.8 mm**. The first mismatch is at character 2. The field selects the **6** in your copy. Check the paper first. To see the source, choose **Show original at character 2**. Focus moves to the slider on the **8**. Use the arrow keys to check the rest. Several characters can differ. Nothing advances until you mark the row.

**Thử bằng tiếng Việt.** Nhập **T-17**, chọn **Che số đo và kiểm tra bản chép**, rồi nhập **16.8 mm**. Ô nhập chọn số **6** ở vị trí thứ hai. Kiểm tra trên giấy trước khi bấm **Xem bản gốc ở ký tự thứ 2**. Dùng phím mũi tên để dò tiếp.

The position counts visible characters after trimming outside spaces. If a copy has an extra ending, the review starts at the last source character. A browser without grapheme support or an input longer than 512 UTF-16 units gets a general retry message. The same full-text check applies.

## Can you catch a swapped digit?

Match **T-17**, write the reading, then choose **Cover & check my copy**. Enter **16.8 mm** from the neighbouring row. The reading stays covered and progress stays at two. Try **18.6 mm**. Only the next confirmation marks the row. This optional step compares typed text with the source, so it can also flag a missing zero, changed unit or different decimal separator. It ignores surrounding spaces and accepts canonically equivalent Unicode. It cannot read your handwriting.

Press **Esc** outside a dialog to pause. Switching tabs during the reading, copy check or confirmation clears the temporary answer and requires matching the code again. A checkpoint saves only the original table and progress, including whether this is practice. It leaves out the retyped answer.

**Thử trên giấy.** Nhập **T-17**, chép số đo rồi chọn **Che số đo và kiểm tra bản chép**. Thử **16.8 mm**, sau đó **18.6 mm**. Đối chiếu đúng vẫn cần xác nhận mới đánh dấu dòng. Nhấn **Esc** để tạm dừng.

## A space you can see and type

Some spreadsheets put a narrow no-break space between groups of digits. It looks like the space bar produced it. A strict comparison catches the difference, but a blank magnifier cannot explain it.

Paste the line below as your own worksheet. The gap after 12 is U+202F.

```text
A1|12 345,60 mL
```

1. Match **A1**, open **One character at a time** and move to position 3. A visible ␣ and a spoken-text label identify the narrow no-break space and its code.
2. Choose **Cover & check my copy**. Type the reading with a regular space and compare. The incorrect gap is selected.
3. Open **Special spaces**, select **U+202F** and use **Insert at cursor**. Check your copy again. Only your explicit confirmation advances the row.

**Thử bằng tiếng Việt.** Dán dòng mẫu trên, nhập A1, xem ký tự thứ 3 rồi chọn **Che số đo và kiểm tra bản chép**. Nếu gõ bằng phím cách thông thường, vị trí sai sẽ được chọn. Mở **Khoảng trắng đặc biệt**, chọn **U+202F**, bấm **Chèn tại con trỏ** và đối chiếu lại.

This optional keyboard for imported worksheets has the same 14 choices for every reading. It uses the cursor or selection in your typed copy. It never reads the hidden answer or changes the source. The space bar covers U+0020. The other choices cover the remaining Unicode space separators after NFC normalization. A language switch keeps the selection.

## Bring a sheet

Paste two columns from a spreadsheet without headers, or try these fictional rows.

```text
Mẫu 01|0.30 mm
Mẫu 10|0.03 mm
Mẫu 11|0.33 mm
```

- Use 1–100 rows. Separate each label and value with a tab or a vertical bar. Keep units with the reading. Avoid sensitive information.
- Codes are at most 32 UTF-16 units, readings at most 72. Outer whitespace is trimmed and Unicode is normalized to NFC. Use single spaces inside codes. Matching is case-sensitive. The importer rejects code collisions after lowercasing, invisible control characters and extra columns.
- Use **Tab** to reach the skip link, **Enter** to jump to the task, **Space** to toggle hidden codes and **Enter** in the code field to check a row. Dialogs close with **Escape**. A reading and a completion mark are separate actions.
- The page has no external runtime dependencies. Extract the ZIP and open `index.html` in a modern browser for offline use. A local copy is useful in rooms with intermittent Wi-Fi.

## State, limits and privacy

Progress is the number of marked rows. A match reveals one value without advancing progress. A pause or browser visibility change while reading covers the value. Opening an unfinished checkpoint always starts paused. Undo removes the last mark. The printed sheet always includes every code, with no readings.

The app does not autosave, send sheet data to a server or install analytics. Refreshing or closing the tab loses unsaved progress. Checkpoints contain **all** labels and readings in unencrypted JSON. Keep them on a trusted device. Hidden labels are a learning aid. They do not restrict access to the file. The app cannot verify handwriting, paper position or the correctness of input values. It is intended for classroom exercises.

## Verification

Run `node --test check.cjs` with Node.js 22 or newer. The tests load the same engine used by the browser. They cover 101 progress positions, exact label matches, Unicode, malformed files and sheet limits. No package installation is needed.

The offline tests include 216 variations of a 72-character reading, with one insertion, deletion or replacement at each position. They also check composed and decomposed accents and endings of different lengths.

For a manual check, try a wrong code, a correct one, a pause and a resume. Check that the pending row stays put. Save while reading, reopen the JSON and confirm the reading is covered. Print to PDF and search for a distinctive reading. Repeat in Vietnamese and with larger type.

Automated checks in Edge exercised widths from 320 to 1280 pixels, a 100-row sheet and four checkpoint states. The visibility event was simulated in the test browser. Automated accessibility checks have limits, including inconclusive contrast checks. Character checks cover 101 positions, including the longest permitted single-byte example, a comma, a trailing zero, a superscript and a single digit. Tests also cover switching languages, clearing the view on interruption and using a browser without segmentation. Classroom evaluation and assisted screen reader testing remain open.

[Practice sheet](images/practice.png) · [Matched reading](images/reading.png) · [Pause](images/paused.png) · [Vietnamese mobile view](images/mobile-vi.png)

## Credits

Quang Huy, Hack4Service participant and project owner. OpenAI Codex assisted with design, implementation, testing, screenshots and writing. All practice measurements are fictional. Built with HTML, CSS and JavaScript. Playwright and axe-core were used for testing.
