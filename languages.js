/* 简体中文为键，依次为繁體中文、English、日本語。仅翻译界面和内置样例。 */
(function(root){
const strings={
 "报价对照与差额": ["報價對照與差額","Quote comparison and variances","見積比較と差額"],
 "票面含税净差": ["票面含稅淨差","Net variance incl. tax","記載額の税込差額"],
 "票面高于应算": ["票面高於應算","Above estimate","計算額を上回る"],
 "票面低于应算": ["票面低於應算","Below estimate","計算額を下回る"],
 "明细差额构成": ["明細差額構成","Line variances","明細差額の内訳"],
 "应算未税": ["應算未稅","Net estimate","計算額（税抜）"],
 "金额影响优先": ["金額影響優先","Largest first","差額が大きい順"],
 "恢复原序": ["恢復原序","Reset order","元に戻す"],
 "差额明细": ["差額明細","Breakdown","差額明細"],
 "多报合计": ["多報合計","Overquoted","過大分"],
 "少报合计": ["少報合計","Underquoted","過小分"],
 "各项含税金额均相符": ["各項含稅金額均相符","All line totals match","全項目の税込金額が一致"],
 "票面与明细不符": ["票面與明細不符","Declared and line totals differ","記載額と明細合計が不一致"],
 "已计入同组": ["已計入同組","Counted above","同グループで計上済み"],
 "按含税差额绝对值从大到小排序": ["按含稅差額絕對值從大到小排序","Sort by largest absolute tax-inclusive variance","税込差額の絶対値が大きい順に並べる"],
 "恢复原有顺序": ["恢復原有順序","Restore original order","元の順序に戻す"],
 "票面已调减 {0} 元": ["票面已調減 {0} 元","Declared total reduced by CNY {0}","記載額を {0} 元減額"],
 "票面已调增 {0} 元": ["票面已調增 {0} 元","Declared total raised by CNY {0}","記載額を {0} 元増額"],
 "尺衡": [
  "尺衡",
  "ChiHeng",
  "尺衡"
 ],
 "物料报价核算": [
  "物料報價核算",
  "Material quotes",
  "資材見積"
 ],
 "尺衡 · 物料报价核算": [
  "尺衡 · 物料報價核算",
  "ChiHeng · Material quotes",
  "尺衡 · 資材見積"
 ],
 "语言": [
  "語言",
  "Language",
  "言語"
 ],
 "仅本机运行": [
  "本機離線",
  "Offline",
  "オフライン"
 ],
 "操作指引": [
  "操作指南",
  "Guide",
  "使い方"
 ],
 "撤销上一步": [
  "復原上一步",
  "Undo last change",
  "直前の変更を取り消す"
 ],
 "撤销": [
  "復原",
  "Undo",
  "元に戻す"
 ],
 "导入": [
  "匯入",
  "Import",
  "取込"
 ],
 "导出": [
  "匯出",
  "Export",
  "出力"
 ],
 "修改项目名称与税率": [
  "編輯專案名稱與稅率",
  "Edit project name and tax rate",
  "案件名と税率を編集"
 ],
 "从空白开始": [
  "新建空白",
  "New",
  "新規作成"
 ],
 "切换样例": [
  "切換範例",
  "Examples",
  "サンプル"
 ],
 "核对报价": [
  "核對報價",
  "Check quote",
  "見積を照合"
 ],
 "应算金额": [
  "應算金額",
  "Calculated amounts",
  "計算金額"
 ],
 "报价工作台": [
  "報價工作臺",
  "Quotation workspace",
  "見積ワークスペース"
 ],
 "工作表": [
  "工作表",
  "Worksheets",
  "シート"
 ],
 "核算规则": [
  "核算規則",
  "Calculation rules",
  "計算ルール"
 ],
 "报价仅在当前页面处理，关闭前请导出项目存档。": [
  "報價僅在此頁面處理，關閉前請匯出專案檔。",
  "Quotes stay on this page. Export your project before closing.",
  "見積データはこのページ内でのみ処理します。閉じる前に案件を保存してください。"
 ],
 "逐行取分 · 查看口径": [
  "逐列取至分 · 查看規則",
  "Line rounding rules",
  "行ごとの丸め規則"
 ],
 "含错示例": [
  "含錯範例",
  "Quote with errors",
  "誤りのある見積"
 ],
 "无错示例": [
  "正確範例",
  "Verified quote",
  "照合済み見積"
 ],
 "展板算例": [
  "展板範例",
  "Display panels",
  "展示パネルの計算例"
 ],
 "展板与支架": [
  "展板與支架",
  "Panels and stands",
  "パネルとスタンド"
 ],
 "空白项目": [
  "空白專案",
  "Blank project",
  "空の案件"
 ],
 "市集搭建原单，复核尺寸、漏项和金额等差异": [
  "市集搭建原單，複核尺寸、漏項和金額等差異",
  "Check dimensions, omissions and charges in a market setup quote.",
  "マルシェ設営の元見積から寸法や計上漏れ、金額の誤りを探します。"
 ],
 "同一份点位和价目，核对正确报价": [
  "同一份點位和價目，核對正確報價",
  "Check a correct quote against the same sites and rates.",
  "同じ設置場所と価格表で正しい見積を照合します。"
 ],
 "2 m × 3 m 展板，共 2 块，按面积计价": [
  "2 m × 3 m 展板，共 2 塊，按面積計價",
  "Two 2 m × 3 m panels, priced by area.",
  "2 m × 3 m のパネル2枚を面積で計算します。"
 ],
 "同一点位含两种物料，按面积和按件混合计价": [
  "同一點位含兩種物料，按面積和按件混合計價",
  "One site, two items, priced by area and by piece.",
  "1か所で面積単価と個数単価を併用します。"
 ],
 "江畔创意市集 · 活动搭建": [
  "江畔創意市集 · 活動搭建",
  "Riverside Market · Event setup",
  "川辺のマルシェ · 会場設営"
 ],
 "展板制作 · 面积计价": [
  "展板制作 · 面積計價",
  "Display panels · Area pricing",
  "展示パネル製作 · 面積単価"
 ],
 "展板与支架 · 混合计价": [
  "展板與支架 · 混合計價",
  "Panels and stands · Mixed pricing",
  "パネルとスタンド · 混合単価"
 ],
 "新建物料报价": [
  "新建物料報價",
  "New material quote",
  "新規資材見積"
 ],
 "桁架喷绘": [
  "桁架噴繪",
  "Truss banner",
  "トラス用バナー"
 ],
 "导视立牌": [
  "導視立牌",
  "Wayfinding sign",
  "案内看板"
 ],
 "写真背板": [
  "寫真背板",
  "Printed backdrop",
  "背景パネル"
 ],
 "舞台地毯": [
  "舞臺地毯",
  "Stage carpet",
  "ステージ用カーペット"
 ],
 "折叠展架": [
  "折疊展架",
  "Folding display",
  "折り畳み式展示台"
 ],
 "亚克力桌牌": [
  "亞克力桌牌",
  "Acrylic nameplate",
  "アクリル卓上札"
 ],
 "展板": [
  "展板",
  "Display panel",
  "展示パネル"
 ],
 "支架": [
  "支架",
  "Stand",
  "スタンド"
 ],
 "入口门头": [
  "入口門頭",
  "Entrance arch",
  "入口アーチ"
 ],
 "签到台": [
  "簽到臺",
  "Check-in desk",
  "受付"
 ],
 "主舞台": [
  "主舞臺",
  "Main stage",
  "メインステージ"
 ],
 "市集摊位": [
  "市集攤位",
  "Market stalls",
  "出店ブース"
 ],
 "互动区": [
  "互動區",
  "Activity area",
  "体験エリア"
 ],
 "休息区": [
  "休息區",
  "Lounge",
  "休憩エリア"
 ],
 "展区": [
  "展區",
  "Exhibit area",
  "展示エリア"
 ],
 "点位与价格": [
  "點位與價格",
  "Sites & prices",
  "設置先と単価"
 ],
 "原始报价": [
  "原始報價",
  "Original quote",
  "元の見積"
 ],
 "核算明细": [
  "核算明細",
  "Calculations",
  "計算明細"
 ],
 "差异复核": [
  "差異複核",
  "Review",
  "差異の確認"
 ],
 "待修正": [
  "待修正",
  "Check",
  "要修正"
 ],
 "待核实": [
  "待核實",
  "Check",
  "要確認"
 ],
 "未命名项目": [
  "未命名專案",
  "Untitled project",
  "無題の案件"
 ],
 "本地导入": [
  "本機匯入",
  "Imported",
  "取込済み"
 ],
 "自建项目": [
  "自建專案",
  "Custom",
  "新規案件"
 ],
 "模拟数据": [
  "模擬資料",
  "Sample",
  "サンプル"
 ],
 "请补充清单依据": [
  "請補充清單依據",
  "Complete the input tables",
  "基礎データを入力してください"
 ],
 "尚未生成原单": [
  "尚未生成原單",
  "No quote yet",
  "見積未作成"
 ],
 "请检查票面金额": [
  "請檢查票面金額",
  "Check the stated total",
  "記載金額を確認してください"
 ],
 "票面与应算相同": [
  "票面與應算相同",
  "Matches calculated total",
  "計算金額と一致"
 ],
 "相差 {0} 元": [
  "相差 {0} 元",
  "Difference {0} CNY",
  "差額 {0} 人民元"
 ],
 "待补充": [
  "待補充",
  "Incomplete",
  "入力不足"
 ],
 "可生成": [
  "可生成",
  "Create",
  "作成可能"
 ],
 "已核对": [
  "已核對",
  "Verified",
  "確認済み"
 ],
 "{0} 处待核": [
  "{0} 處待核",
  "Check {0}",
  "要確認 {0} 件"
 ],
 "应算含税合计": [
  "應算含稅合計",
  "Calculated total incl. tax",
  "計算合計（税込）"
 ],
 "（元）": [
  "（元）",
  "(CNY)",
  "（人民元）"
 ],
 "人民币大写": [
  "人民幣大寫",
  "RMB in Chinese",
  "人民元の大字表記"
 ],
 "请先完善清单依据与项目设置": [
  "請先完善清單依據與專案設定",
  "Complete the data and project settings first.",
  "基礎データと案件設定を入力してください。"
 ],
 "未税金额": [
  "未稅金額",
  "Net amount",
  "税抜金額"
 ],
 "税额": [
  "稅額",
  "Tax",
  "税額"
 ],
 "修改税率": [
  "修改稅率",
  "Edit tax rate",
  "税率を編集"
 ],
 "当前票面合计": [
  "當前票面合計",
  "Current total",
  "現在の記載額"
 ],
 "原单票面合计": [
  "原單票面合計",
  "Quoted total",
  "元の記載額"
 ],
 "待补": [
  "待補",
  "Edit",
  "要入力"
 ],
 "通过": [
  "通過",
  "OK",
  "一致"
 ],
 "核算依据有 {0} 处待补，纠正后自动重算": [
  "核算依據有 {0} 處待補，糾正后自動重算",
  "Input errors ({0}). Totals update as you fix them.",
  "入力エラーは{0}件です。修正後に自動で再計算します。"
 ],
 "其余 {0} 处请查看标记的单元格。": [
  "其余 {0} 處請檢視標記的儲存格。",
  "See highlighted cells for the other {0} errors.",
  "残り{0}件は強調表示されたセルをご確認ください。"
 ],
 "依据待补": [
  "依據待補",
  "Incomplete inputs",
  "基礎データ不足"
 ],
 "核对通过": [
  "核對通過",
  "Quote verified",
  "照合完了"
 ],
 "物料编号": [
  "物料編號",
  "Item ID",
  "資材ID"
 ],
 "物料名称": [
  "物料名稱",
  "Item name",
  "資材名"
 ],
 "计价单位": [
  "計價單位",
  "Billing unit",
  "単価単位"
 ],
 "未税单价": [
  "未稅單價",
  "Net price",
  "税抜単価"
 ],
 "点位编号": [
  "點位編號",
  "Site ID",
  "設置先ID"
 ],
 "点位名称": [
  "點位名稱",
  "Site name",
  "設置先名"
 ],
 "宽": [
  "寬",
  "Width",
  "幅"
 ],
 "高": [
  "高",
  "Height",
  "高さ"
 ],
 "尺寸单位": [
  "尺寸單位",
  "Length unit",
  "寸法単位"
 ],
 "数量": [
  "數量",
  "Qty",
  "数量"
 ],
 "含税合计": [
  "含稅合計",
  "Total incl. tax",
  "税込合計"
 ],
 "票面合计": [
  "票面合計",
  "Stated total",
  "記載合計"
 ],
 "原单税率（%）": [
  "原單稅率（%）",
  "Quoted rate (%)",
  "元の税率（%）"
 ],
 "项目名称": [
  "專案名稱",
  "Project name",
  "案件名"
 ],
 "税率": [
  "稅率",
  "Tax rate",
  "税率"
 ],
 "数据来源": [
  "資料來源",
  "Source",
  "データ出典"
 ],
 "自拟模拟数据，金额单位为元": [
  "自擬模擬資料，金額單位為元",
  "Fictional data. All amounts in CNY.",
  "架空データ。金額はすべて人民元。"
 ],
 "标准价目": [
  "標準價目",
  "Price list",
  "標準価格表"
 ],
 "点位需求": [
  "點位需求",
  "Site requirements",
  "設置先別の必要資材"
 ],
 "原单汇总": [
  "原單彙總",
  "Quote summary",
  "見積概要"
 ],
 "项目": [
  "專案",
  "Project",
  "案件"
 ],
 "新增物料": [
  "新增物料",
  "Add item",
  "資材追加"
 ],
 "新增需求": [
  "新增需求",
  "Add row",
  "行追加"
 ],
 "计价": [
  "計價",
  "Unit",
  "単位"
 ],
 "单价（元）": [
  "單價（元）",
  "Price (CNY)",
  "単価（元）"
 ],
 "操作": [
  "操作",
  "Actions",
  "操作"
 ],
 "未税": [
  "未稅",
  "Net",
  "税抜"
 ],
 "点位": [
  "點位",
  "Site",
  "設置先"
 ],
 "位置": [
  "位置",
  "Location",
  "場所"
 ],
 "单位": [
  "單位",
  "Unit",
  "単位"
 ],
 "可选": [
  "選填",
  "Optional",
  "任意"
 ],
 "选填": [
  "選填",
  "Optional",
  "任意"
 ],
 "单价均为未税价，按件或平方米计价": [
  "單價均為未稅價，按件或平方米計價",
  "Net price per item or square metre.",
  "単価は税抜で、個数または面積で計算します。"
 ],
 "先添加一种物料": [
  "先添加一種物料",
  "Add your first item",
  "資材を追加してください"
 ],
 "录入编号、名称、单位和未税单价。": [
  "錄入編號、名稱、單位和未稅單價。",
  "Enter the item ID, name, billing unit and net price.",
  "資材ID、名称、単位、税抜単価を入力します。"
 ],
 "同一位置可有多种物料，切换 m / mm 自动换算": [
  "同一位置可有多種物料，切換 m / mm 自動換算",
  "Multiple items per site. Switching m and mm converts dimensions.",
  "同じ設置先に複数の資材を登録できます。m と mm は自動換算します。"
 ],
 "再登记点位和用量": [
  "再登記點位和用量",
  "Add sites and quantities",
  "設置先と数量を登録してください"
 ],
 "按件物料请将宽、高和尺寸单位留空。": [
  "按件物料請將寬、高和尺寸單位留空。",
  "For unit pricing, leave width, height and length unit blank.",
  "個数単価の場合は幅、高さ、寸法単位を空欄にします。"
 ],
 "直接修改单元格。原始报价独立保留，按「点位编号 + 物料编号」匹配。": [
  "直接修改儲存格。原始報價獨立保留，按「點位編號 + 物料編號」匹配。",
  "Edit cells directly. Site ID and item ID link each row to the original quote, which stays unchanged.",
  "セルを直接編集できます。元の見積は変更せず、設置先IDと資材IDの組み合わせで照合します。"
 ],
 "按依据生成报价": [
  "按依據生成報價",
  "Build quote",
  "見積を作成"
 ],
 "查看核算明细": [
  "檢視核算明細",
  "View calculations",
  "計算明細を見る"
 ],
 "大小写与应算一致": [
  "大小寫與應算一致",
  "Figures and words match the calculation",
  "数字・大字とも計算額と一致"
 ],
 "请检查小写金额": [
  "請檢查小寫金額",
  "Check the amount in figures",
  "数字の金額を確認してください"
 ],
 "原单大小写不符": [
  "原單大小寫不符",
  "Figures and words disagree",
  "数字と大字が不一致"
 ],
 "大小写相符，票面偏差 {0} 元": [
  "大小寫相符，票面偏差 {0} 元",
  "Figures and words match. Difference {0} CNY.",
  "数字と大字は一致。差額 {0} 人民元。"
 ],
 "原单税额": [
  "原單稅額",
  "Quoted tax",
  "元の税額"
 ],
 "明细含税": [
  "明細含稅",
  "Gross sum",
  "明細税込計"
 ],
 "明细与票面相差 {0} 元": [
  "明細與票面相差 {0} 元",
  "Line sum minus stated total {0} CNY",
  "明細と記載合計の差 {0} 人民元"
 ],
 "新增报价行": [
  "新增報價行",
  "Add quote row",
  "見積行追加"
 ],
 "照录原单。票面税率可留空，核定税率在顶部修改。": [
  "照錄原單。票面稅率可留空，核定稅率在頂部修改。",
  "Copy the original figures. The quoted rate is optional. Edit the reference rate above.",
  "元の見積どおりに入力します。記載税率は任意です。基準税率は上部で変更できます。"
 ],
 "票面税率（%）": [
  "票面稅率（%）",
  "Quoted tax rate (%)",
  "記載税率（%）"
 ],
 "票面合计（元）": [
  "票面合計（元）",
  "Stated total (CNY)",
  "記載合計（元）"
 ],
 "票面大写": [
  "票面大寫",
  "RMB in Chinese",
  "記載金額（大字）"
 ],
 "原单小写": [
  "原單小寫",
  "In figures",
  "数字で入力"
 ],
 "请填写原单人民币大写": [
  "請填寫原單人民幣大寫",
  "Original Chinese RMB amount",
  "元の人民元の大字を入力"
 ],
 "物料": [
  "物料",
  "Item",
  "資材"
 ],
 "含税": [
  "含稅",
  "Gross",
  "税込"
 ],
 "暂无原始报价": [
  "暫無原始報價",
  "No original quote",
  "元の見積がありません"
 ],
 "可手动录入、导入 CSV，或按已核定的清单生成。": [
  "可手動錄入、匯入 CSV，或按已核定的清單生成。",
  "Enter it manually, import a CSV or build it from the reference tables.",
  "手入力、CSV取込、または基礎データから作成できます。"
 ],
 "按件时尺寸留空。按面积时切换 m / mm 自动换算，价格与税额单位为元。": [
  "按件時尺寸留空。按面積時切換 m / mm 自動換算，價格與稅額單位為元。",
  "Leave sizes blank for unit pricing. Area pricing converts m and mm automatically. All amounts are in CNY.",
  "個数単価の場合は寸法を空欄にします。面積単価では m と mm を自動換算します。金額は人民元です。"
 ],
 "查看差异": [
  "檢視差異",
  "Review differences",
  "差異を見る"
 ],
 "按件计价，无需换算": [
  "按件計價，無需換算",
  "Per item. No conversion needed.",
  "個数単価のため換算不要"
 ],
 "按件": [
  "按件",
  "Per item",
  "個数単価"
 ],
 "件": [
  "件",
  "pcs",
  "個"
 ],
 "块": [
  "塊",
  "panel",
  "枚"
 ],
 "单块面积": [
  "單塊面積",
  "Area per panel",
  "1枚の面積"
 ],
 "计价方式": [
  "計價方式",
  "Pricing method",
  "計算方法"
 ],
 "未税金额 · 四舍五入到分": [
  "未稅金額 · 四舍五入到分",
  "Net · Rounded to 0.01 CNY",
  "税抜額 · 0.01元に四捨五入"
 ],
 "税额 · 四舍五入到分": [
  "稅額 · 四舍五入到分",
  "Tax · Rounded to 0.01 CNY",
  "税額 · 0.01元に四捨五入"
 ],
 "没有匹配的记录": [
  "沒有匹配的紀錄",
  "No matches",
  "該当する明細がありません"
 ],
 "试试其他物料名称、编号或点位。": [
  "試試其他物料名稱、編號或點位。",
  "Try another item name, ID or site.",
  "別の資材名、ID、設置先をお試しください。"
 ],
 "清除搜索": [
  "清除搜尋",
  "Clear search",
  "検索をクリア"
 ],
 "点位 / 位置": [
  "點位 / 位置",
  "Site / location",
  "設置先 / 場所"
 ],
 "规格尺寸": [
  "規格尺寸",
  "Dimensions",
  "寸法"
 ],
 "计费量": [
  "計費量",
  "Billable qty",
  "請求数量"
 ],
 "税额（{0}）": [
  "稅額（{0}）",
  "Tax ({0})",
  "税額（{0}）"
 ],
 "计算式": [
  "計算式",
  "Formula",
  "計算式"
 ],
 "收起第{0}行计算式": [
  "收起第{0}行計算式",
  "Hide formula for row {0}",
  "{0}行目の計算式を閉じる"
 ],
 "展开第{0}行计算式": [
  "展開第{0}行計算式",
  "Show formula for row {0}",
  "{0}行目の計算式を開く"
 ],
 "暂时无法生成核算明细": [
  "暫時無法生成核算明細",
  "Calculations unavailable",
  "計算明細を作成できません"
 ],
 "请先填好点位、标准价目和项目税率。": [
  "請先填好點位、標準價目和專案稅率。",
  "Complete sites, prices and the project tax rate first.",
  "設置先、標準価格、案件税率を入力してください。"
 ],
 "完善清单依据": [
  "完善清單依據",
  "Complete inputs",
  "基礎データを入力"
 ],
 "{0} 个点位": [
  "{0} 個點位",
  "{0} sites",
  "設置先 {0} か所"
 ],
 "{0} 条需求": [
  "{0} 條需求",
  "{0} requirements",
  "必要資材 {0} 件"
 ],
 "单价未税 · 金额单位为元": [
  "單價未稅 · 金額單位為元",
  "Net prices · CNY",
  "税抜単価 · 人民元"
 ],
 "查找点位或物料": [
  "查找點位或物料",
  "Search sites or items",
  "設置先・資材を検索"
 ],
 "收起全部": [
  "收起全部",
  "Collapse all",
  "すべて閉じる"
 ],
 "展开计算式": [
  "展開計算式",
  "Show formulas",
  "計算式を表示"
 ],
 "以上按点位需求和标准价目计算。点击任意明细查看计价过程。": [
  "以上按點位需求和標準價目計算。點擊任意明細檢視計價過程。",
  "Based on site requirements and the price list. Select a row to see the calculation.",
  "設置先別の必要資材と標準価格を使用しています。行を選ぶと計算過程が表示されます。"
 ],
 "修改清单依据": [
  "修改清單依據",
  "Edit inputs",
  "基礎データを編集"
 ],
 "复制": [
  "複製",
  "Copy",
  "複製"
 ],
 "删除": [
  "刪除",
  "Delete",
  "削除"
 ],
 "第{0}行": [
  "第{0}列",
  "Row {0}",
  "{0}行目"
 ],
 "{0} 第 {1} 行": [
  "{0} 第 {1} 列",
  "{0} · Row {1}",
  "{0} · {1}行目"
 ],
 "左右滑动可查看其余列": [
  "左右滑動可查看其餘欄",
  "Scroll horizontally for more columns",
  "左右にスクロールすると他の列を表示できます"
 ],
 "元": [
  "元",
  "CNY",
  "人民元"
 ],
 "1 个点位": [
  "1 個點位",
  "1 site",
  "設置先 1 か所"
 ],
 "1 条需求": [
  "1 條需求",
  "1 requirement",
  "必要資材 1 件"
 ],
 "类型": [
  "類型",
  "Type",
  "種類"
 ],
 "位置与字段": [
  "位置與欄位",
  "Row / field",
  "行・項目"
 ],
 "原值": [
  "原值",
  "Quoted",
  "元の値"
 ],
 "应有值": [
  "應有值",
  "Expected",
  "基準値"
 ],
 "差额（原减应）": [
  "差額（原減應）",
  "Difference",
  "差額（元−基準）"
 ],
 "判定依据与修正建议": [
  "判定依據與修正建議",
  "Reason and suggested fix",
  "判定根拠と修正案"
 ],
 "整单": [
  "整單",
  "Whole quote",
  "見積全体"
 ],
 "本项含税差 {0}": [
  "本項含稅差 {0}",
  "Gross difference {0}",
  "税込差額 {0}"
 ],
 "联动影响": [
  "聯動影響",
  "Related changes",
  "連動する変更"
 ],
 "定位": [
  "定位",
  "Locate",
  "移動"
 ],
 "处理": [
  "處理",
  "Fix",
  "修正"
 ],
 "缺失": [
  "缺失",
  "Missing",
  "未記載"
 ],
 "无对应需求": [
  "無對應需求",
  "No matching requirement",
  "該当する必要資材なし"
 ],
 "合计": [
  "合計",
  "Total",
  "合計"
 ],
 "{0} 行": [
  "{0} 列",
  "{0} rows",
  "{0} 行"
 ],
 "按点位与物料核对差额": [
  "按點位與物料核對差額",
  "Differences by site and item",
  "設置先・資材別の差額"
 ],
 "原单明细减应算": [
  "原單明細減應算",
  "Quoted lines minus expected",
  "元の明細合計 − 計算額"
 ],
 "同一组合只汇总一次，重复行合并计算，缺失行原单金额为 0。金额无效时显示「—」。": [
  "同一組合只匯總一次，重複行合并計算，缺失行原單金額為 0。金額無效時顯示「—」。",
  "Each site and item pair is counted once. Duplicate rows are combined. Missing rows count as zero. Invalid amounts show “—”.",
  "設置先と資材の組ごとに重複行を合算します。未記載行は0、無効な金額は「—」で表示します。"
 ],
 "差额明细 CSV": [
  "差額明細 CSV",
  "Difference CSV",
  "差額明細 CSV"
 ],
 "点位 / 物料": [
  "點位 / 物料",
  "Site / item",
  "設置先 / 資材"
 ],
 "原单行号": [
  "原單列號",
  "Quote rows",
  "元の行番号"
 ],
 "应算税额": [
  "應算稅額",
  "Expected tax",
  "計算税額"
 ],
 "应算含税": [
  "應算含稅",
  "Expected gross",
  "計算税込額"
 ],
 "原单含税": [
  "原單含稅",
  "Quoted gross",
  "元の税込額"
 ],
 "含税差额": [
  "含稅差額",
  "Gross difference",
  "税込差額"
 ],
 "税额差": [
  "稅額差",
  "Tax difference",
  "税額差"
 ],
 "先完善核算依据": [
  "先完善核算依據",
  "Complete the inputs first",
  "基礎データを入力してください"
 ],
 "为防止误判，依据有误时暂停核对。": [
  "為防止誤判，依據有誤時暫停核對。",
  "Review is paused until input errors are fixed.",
  "誤判定を防ぐため、入力エラーがある間は照合を停止します。"
 ],
 "返回点位与价格": [
  "返回點位與價格",
  "Back to sites & prices",
  "設置先と単価に戻る"
 ],
 "已保留首次修正前的报价与核对结果": [
  "已保留首次修正前的報價與核對結果",
  "Original quote and first review saved",
  "初回修正前の見積と照合結果を保存しました"
 ],
 "收起修正前记录": [
  "收起修正前紀錄",
  "Hide original review",
  "元の記録を閉じる"
 ],
 "查看修正前记录": [
  "檢視修正前紀錄",
  "Show original review",
  "元の記録を見る"
 ],
 "导出原单": [
  "匯出原單",
  "Export original",
  "元の見積を出力"
 ],
 "修正前的核对记录": [
  "修正前的核對紀錄",
  "Review before corrections",
  "修正前の照合記録"
 ],
 "当时应算 ¥{0}，原单票面 ¥{1}，共 {2} 处差异。": [
  "當時應算 ¥{0}，原單票面 ¥{1}，共 {2} 處差異。",
  "Expected CNY {0} · Quoted CNY {1} · Differences {2}",
  "計算額 {0} 元、記載額 {1} 元、差異 {2} 件。"
 ],
 "恢复此记录": [
  "還原此紀錄",
  "Restore this version",
  "この記録を復元"
 ],
 "核对通过。": [
  "核對通過。",
  "All checks passed.",
  "照合に合格しました。"
 ],
 "修正前 · 票面合计": [
  "修正前 · 票面合計",
  "Before · Quoted total",
  "修正前の記載額"
 ],
 "当前 · 票面合计": [
  "當前 · 票面合計",
  "Now · Quoted total",
  "現在の記載額"
 ],
 "{0} 处差异": [
  "{0} 處差異",
  "{0} differences",
  "差異 {0} 件"
 ],
 "{0} 条报价与清单依据一致，金额、税额及大写均已核对。": [
  "{0} 條報價與清單依據一致，金額、稅額及大寫均已核對。",
  "All {0} quote rows match. Amounts, tax and Chinese RMB wording are verified.",
  "見積{0}行が基礎データと一致し、金額、税額、大字も確認済みです。"
 ],
 "差异清单": [
  "差異清單",
  "Review report",
  "差異一覧"
 ],
 "导出报价单": [
  "匯出報價單",
  "Export quote",
  "見積書を出力"
 ],
 "点位与物料": [
  "點位與物料",
  "Sites and items",
  "設置先と資材"
 ],
 "{0} 个点位，{1} 条需求均已匹配": [
  "{0} 個點位，{1} 條需求均已匹配",
  "Sites matched · {0}. Requirements matched · {1}.",
  "設置先{0}か所、必要資材{1}件が一致しました。"
 ],
 "单价与税额": [
  "單價與稅額",
  "Prices and tax",
  "単価と税額"
 ],
 "未税 ¥{0}，税额 ¥{1}": [
  "未稅 ¥{0}，稅額 ¥{1}",
  "Net CNY {0} · Tax CNY {1}",
  "税抜 {0} 元、税額 {1} 元"
 ],
 "票面大小写": [
  "票面大小寫",
  "Amount in Chinese",
  "記載金額の大字"
 ],
 "票面金额待修正": [
  "票面金額待修正",
  "Check stated total",
  "記載合計を確認"
 ],
 "票面与应算一致": [
  "票面與應算一致",
  "Stated and expected totals match",
  "記載合計と計算額は一致"
 ],
 "票面比应算多 ¥{0}": [
  "票面比應算多 ¥{0}",
  "CNY {0} above expected",
  "記載額が {0} 元超過"
 ],
 "票面比应算少 ¥{0}": [
  "票面比應算少 ¥{0}",
  "CNY {0} below expected",
  "記載額が {0} 元不足"
 ],
 "明细金额待修正": [
  "明細金額待修正",
  "Check line totals",
  "明細金額を確認"
 ],
 "原单逐行合计 ¥{0}": [
  "原單逐列合計 ¥{0}",
  "Line sum CNY {0}",
  "元の明細合計 {0} 元"
 ],
 "发现 {0} 处差异": [
  "發現 {0} 處差異",
  "{0} differences found",
  "差異 {0} 件"
 ],
 "票面 ¥{0}": [
  "票面 ¥{0}",
  "Stated CNY {0}",
  "記載額 {0} 元"
 ],
 "联动影响不重复计数": [
  "聯動影響不重複計數",
  "Related changes counted once",
  "連動する差異は重複集計しません"
 ],
 "导出清单": [
  "匯出清單",
  "Export report",
  "一覧出力"
 ],
 "按依据修正": [
  "按依據修正",
  "Fix all",
  "一括修正"
 ],
 "「定位」查看原值。「处理」预览本项改动，确认后生效。每个组合只列一次含税差。": [
  "「定位」檢視原值。「處理」預覽本項改動，確認后生效。每個組合只列一次含稅差。",
  "Locate opens the source row. Fix previews a change for approval. The gross difference is shown once per site and item pair.",
  "「移動」で元の値を確認できます。「修正」で変更をプレビューし、確定すると反映されます。税込差額は各組に1回表示します。"
 ],
 "编辑原始报价": [
  "編輯原始報價",
  "Edit original quote",
  "元の見積を編集"
 ],
 "关闭": [
  "關閉",
  "Close",
  "閉じる"
 ],
 "取消": [
  "取消",
  "Cancel",
  "キャンセル"
 ],
 "项目设置": [
  "專案設定",
  "Project settings",
  "案件設定"
 ],
 "统一税率（%）": [
  "統一稅率（%）",
  "Project tax rate (%)",
  "共通税率（%）"
 ],
 "可填 0 至 100，最多两位小数。调整税率会重算全部应算税额，原始报价保持不变。": [
  "可填 0 至 100，最多兩位小數。調整稅率會重算全部應算稅額，原始報價保持不變。",
  "Enter 0–100 with up to two decimal places. Changing this rate recalculates expected tax and leaves the original quote untouched.",
  "0～100の値を小数第2位まで入力できます。税率を変更すると計算税額のみを再計算し、元の見積は変更しません。"
 ],
 "保存并重算": [
  "儲存並重算",
  "Save & recalculate",
  "保存して再計算"
 ],
 "请填写有效项目名称": [
  "請填寫有效專案名稱",
  "Enter a valid project name.",
  "有効な案件名を入力してください。"
 ],
 "已更新项目和核算结果": [
  "已更新專案和核算結果",
  "Project and calculations updated.",
  "案件と計算結果を更新しました。"
 ],
 "明白了": [
  "明白了",
  "Got it",
  "閉じる"
 ],
 "本地项目": [
  "本機專案",
  "Local project",
  "ローカル案件"
 ],
 "已打开{0}，可撤销返回上一步": [
  "已打開{0}，可復原返回上一步",
  "Opened {0}. Undo to go back.",
  "「{0}」を開きました。「元に戻す」で戻れます。"
 ],
 "保留当前修改": [
  "保留當前修改",
  "Save your changes?",
  "現在の変更を保存しますか？"
 ],
 "当前页面有未导出的修改。切换后可立即撤销恢复，关闭页面将失去未保存的内容。": [
  "當前頁面有未匯出的修改。切換后可立即復原還原，關閉頁面將失去未儲存的內容。",
  "You have unexported changes. You can undo the switch, but closing this page discards unsaved work.",
  "未保存の変更があります。切り替えは取り消せますが、ページを閉じると変更は失われます。"
 ],
 "先保存当前项目": [
  "先儲存目前專案",
  "Save this project first",
  "先に現在の案件を保存"
 ],
 "继续切换": [
  "繼續切換",
  "Switch anyway",
  "切り替える"
 ],
 "切换演示样例": [
  "切換示範範例",
  "Choose an example",
  "サンプルを選択"
 ],
 "以下点位和价格均为自拟模拟数据。": [
  "以下點位和價格均為自擬模擬資料。",
  "All sites and prices are fictional.",
  "設置先と価格はすべて架空のデータです。"
 ],
 "恢复当前样例": [
  "重設目前範例",
  "Reset this example",
  "このサンプルをリセット"
 ],
 "未填点位": [
  "未填點位",
  "No site ID",
  "設置先IDなし"
 ],
 "未填编号": [
  "未填編號",
  "No item ID",
  "資材IDなし"
 ],
 "点位需求第 {0} 行　·　标准价目第 {1} 行": [
  "點位需求第 {0} 列　·　標準價目第 {1} 列",
  "Requirements row {0} · Price list row {1}",
  "必要資材の{0}行目 · 価格表の{1}行目"
 ],
 "未税 ¥{0} + 税额 ¥{1} = 含税 ¥{2}": [
  "未稅 ¥{0} + 稅額 ¥{1} = 含稅 ¥{2}",
  "Net {0} + tax {1} = gross {2} CNY",
  "税抜 {0} 元 + 税額 {1} 元 = 税込 {2} 元"
 ],
 "用修正后的明细合计更新票面小写和大写": [
  "用修正后的明細合計更新票面小寫和大寫",
  "Update both figures and Chinese RMB wording from the corrected line sum.",
  "修正後の明細合計で記載金額の数字と大字を更新する"
 ],
 "修正后仍有无效金额或超限合计，本次保留原票面。": [
  "修正后仍有無效金額或超限合計，本次保留原票面。",
  "The revised sum is still invalid or too large. The stated total will be kept.",
  "修正後の金額が無効または上限を超えるため、元の記載額を残します。"
 ],
 "确认后保留本轮首次修正前的原单。可以撤销本步，也可恢复整单。": [
  "確認后保留本輪首次修正前的原單。可以復原本步，也可還原整單。",
  "The first original is kept. You can undo this step or restore the full quote.",
  "最初の修正前の見積を保持します。この操作を取り消すか、全体を復元できます。"
 ],
 "确认处理": [
  "確認處理",
  "Apply fix",
  "修正を確定"
 ],
 "已处理，整单复核通过": [
  "已處理，整單複核通過",
  "Applied. All checks passed.",
  "修正しました。全項目が一致しました。"
 ],
 "已处理，剩余 {0} 处待复核": [
  "已處理，剩余 {0} 處待複核",
  "Applied. Remaining issues · {0}",
  "修正しました。残り{0}件です。"
 ],
 "修正后明细合计": [
  "修正后明細合計",
  "Revised line sum",
  "修正後の明細合計"
 ],
 "修正后票面合计": [
  "修正后票面合計",
  "Revised stated total",
  "修正後の記載合計"
 ],
 "待复核": [
  "待複核",
  "Open issues",
  "要確認"
 ],
 "请先完善核算依据": [
  "請先完善核算依據",
  "Complete the reference tables first.",
  "先に基礎データを入力してください。"
 ],
 "按依据修正整单": [
  "按依據修正整單",
  "Rebuild the entire quote",
  "見積全体を修正"
 ],
 "生成一份报价": [
  "生成一份報價",
  "Create a quote",
  "見積を作成"
 ],
 "将按点位需求与标准价目重建 {0} 行报价，填入应算尺寸、数量、单价、税额和大小写。原单多余行将被移除，已填票面税率会改为核定值。": [
  "將按點位需求與標準價目重建 {0} 列報價，填入應算尺寸、數量、單價、稅額和大小寫。原單多余行將被移除，已填票面稅率會改為核定值。",
  "Rebuild {0} quote rows with the reference dimensions, quantities, prices, tax and totals in figures and Chinese words. Extra rows will be removed. Any quoted tax rate will be updated to the project rate.",
  "必要資材と標準価格から{0}行を再作成し、寸法、数量、単価、税額、金額の数字と大字を更新します。余分な行を削除し、記載税率があれば基準税率に合わせます。"
 ],
 "当前票面": [
  "當前票面",
  "Stated total",
  "現在の記載額"
 ],
 "应算合计": [
  "應算合計",
  "Expected total",
  "計算合計"
 ],
 "将保留本轮首次修正前的快照。请先导出项目以留存中间版本。": [
  "將保留本輪首次修正前的快照。請先匯出專案以留存中間版本。",
  "The first original stays saved. Export now to keep this interim version.",
  "最初の修正前の記録を残します。中間版を残すには、先に案件を出力してください。"
 ],
 "将保留修正前的原单与 {0} 处差异。": [
  "將保留修正前的原單與 {0} 處差異。",
  "The original quote and its {0} differences will be kept.",
  "修正前の見積と差異{0}件を保存します。"
 ],
 "根据 {0} 条需求生成报价，含税合计 ¥{1}。生成后仍可逐项编辑。": [
  "根據 {0} 條需求生成報價，含稅合計 ¥{1}。生成后仍可逐項編輯。",
  "Create a quote for {0} requirements, totalling CNY {1} including tax. You can edit it afterwards.",
  "必要資材{0}件から税込 {1} 元の見積を作成します。作成後も編集できます。"
 ],
 "确认修正并保留原单": [
  "確認修正并保留原單",
  "Fix and keep original",
  "元の見積を残して修正"
 ],
 "确认生成": [
  "確認生成",
  "Create quote",
  "作成する"
 ],
 "已修正并重新核对，原单已保留": [
  "已修正并重新核對，原單已保留",
  "Fixed and rechecked. Original saved.",
  "修正して再照合しました。元の見積は保持されています。"
 ],
 "报价已生成并通过核对": [
  "報價已生成并通過核對",
  "Quote created and verified.",
  "見積を作成し、照合しました。"
 ],
 "已定位缺失的点位需求，请到原始报价补行": [
  "已定位缺失的點位需求，請到原始報價補行",
  "Missing requirement located. Add it to the original quote.",
  "未計上の必要資材を表示しました。元の見積に追加してください。"
 ],
 "每表最多 {0} 行，请拆分项目": [
  "每表最多 {0} 列，請拆分專案",
  "Limit {0} rows per sheet. Split the project.",
  "1シートの上限は{0}行です。案件を分割してください。"
 ],
 "已复制行，请核实编号和规格": [
  "已復制行，請核實編號和規格",
  "Row copied. Check IDs and dimensions.",
  "行を複製しました。IDと仕様を確認してください。"
 ],
 "已删除第 {0} 行，可撤销": [
  "已刪除第 {0} 列，可復原",
  "Row {0} deleted. Undo to restore.",
  "{0}行目を削除しました。取り消し可能です。"
 ],
 "已撤销上一步": [
  "已復原上一步",
  "Last change undone.",
  "直前の変更を取り消しました。"
 ],
 "恢复修正前的整单": [
  "還原修正前的整單",
  "Restore the original quote",
  "修正前の見積を復元"
 ],
 "将按本轮首次修正前快照恢复点位、价格、报价与项目设置，可通过撤销返回当前版本。": [
  "將按本輪首次修正前快照還原點位、價格、報價與專案設定，可通過復原返回當前版本。",
  "Restore sites, prices, quote and settings from before the first fix. Undo returns to the current version.",
  "最初の修正前の設置先、価格、見積、案件設定を復元します。「元に戻す」で現在の版に戻せます。"
 ],
 "确认恢复": [
  "確認還原",
  "Restore",
  "復元する"
 ],
 "原尺寸或单位无效，已保留原数值，请重新核对": [
  "原尺寸或單位無效，已保留原數值，請重新核對",
  "Invalid size or unit. Original values kept. Please check them.",
  "元の寸法または単位が無効です。元の値を保持しました。ご確認ください。"
 ],
 "项目存档.json": [
  "專案檔.json",
  "Project.json",
  "案件データ.json"
 ],
 "修正前原单.json": [
  "修正前原單.json",
  "Original.json",
  "修正前の見積.json"
 ],
 "核算明细.csv": [
  "核算明細.csv",
  "Calculations.csv",
  "計算明細.csv"
 ],
 "当前差异.csv": [
  "當前差異.csv",
  "Differences.csv",
  "現在の差異.csv"
 ],
 "含税差额明细.csv": [
  "含稅差額明細.csv",
  "Gross differences.csv",
  "税込差額明細.csv"
 ],
 "物料报价单": [
  "物料報價單",
  "Material quote",
  "資材見積書"
 ],
 "报价差异清单": [
  "報價差異清單",
  "Quote review",
  "見積差異一覧"
 ],
 "已请求本地下载，请检查浏览器下载目录": [
  "已要求下載，請檢查瀏覽器下載資料夾",
  "Download requested. Check your downloads folder.",
  "ダウンロードフォルダーを確認してください。"
 ],
 "导出与留档": [
  "匯出與儲存",
  "Export & save",
  "出力と保存"
 ],
 "保存项目 · JSON": [
  "儲存專案 · JSON",
  "Save project · JSON",
  "案件を保存 · JSON"
 ],
 "保留三张表、票面信息和首次修正前快照": [
  "保留三張表、票面資訊和首次修正前快照",
  "Includes all tables, stated totals and the pre-correction snapshot.",
  "全表、記載情報、初回修正前の記録を保存します。"
 ],
 "物料报价单 · HTML": [
  "物料報價單 · HTML",
  "Material quote · HTML",
  "資材見積書 · HTML"
 ],
 "按清单依据核算，打开后可打印或另存 PDF": [
  "按清單依據核算，打開后可打印或另存 PDF",
  "Calculated from the reference tables. Print or save as PDF.",
  "基礎データで計算した見積です。印刷やPDF保存ができます。"
 ],
 "报价差异清单 · HTML": [
  "報價差異清單 · HTML",
  "Quote review · HTML",
  "見積差異一覧 · HTML"
 ],
 "当前差异、判定与建议，含首次修正前记录": [
  "當前差異、判定與建議，含首次修正前紀錄",
  "Differences, reasons and fixes, including the first review.",
  "現在の差異、理由、修正案と初回修正前の記録です。"
 ],
 "导出单表 CSV": [
  "單表匯出 CSV",
  "Export one sheet · CSV",
  "個別の表をCSV出力"
 ],
 "当前差异": [
  "當前差異",
  "Current differences",
  "現在の差異"
 ],
 "含税差额明细": [
  "含稅差額明細",
  "Gross differences",
  "税込差額明細"
 ],
 "依据有误时暂不导出核算结果。": [
  "依據有誤時暫不匯出核算結果。",
  "Correct input errors to export results. ",
  "基礎データを修正してから結果を出力してください。"
 ],
 "可回导前四张原表。核算明细和当前差异仅供查阅。含前导零的编号，请在表格软件中按文本读取。": [
  "前四張原表可重新匯入，後三張供查閱。含前導零的編號，請在試算表中以文字讀取。",
  "The first four CSVs can be imported again. The last three are for reference. Import IDs as text to keep leading zeros.",
  "最初の4表は再取込できます。残りの3表は参照用です。先頭のゼロを残すにはIDを文字列として読み込んでください。"
 ],
 "从本机导入": [
  "從本機匯入",
  "Import local data",
  "ファイルを取り込む"
 ],
 "可导入换单样表 XLSX、项目 JSON 或单表 CSV，也可粘贴带列名的表格。CSV 只替换对应表格。": [
  "可匯入 XLSX 範本、JSON 專案或單表 CSV，也可貼上含欄名的表格。CSV 僅取代對應表格。",
  "Choose a template XLSX, project JSON or single CSV. You can also paste a table with headers. A CSV replaces only its matching sheet.",
  "XLSXテンプレート、案件JSON、単表CSVのほか、見出し付きの表を貼り付けられます。CSVは該当する表だけを置き換えます。"
 ],
 "选择本机文件": [
  "選擇本機檔案",
  "Choose file",
  "ファイルを選択"
 ],
 "下载 Excel 换单样表": [
  "下載 Excel 範本",
  "Download Excel template",
  "Excelテンプレートをダウンロード"
 ],
 "保留四个表名和表头，按值填报，不含公式。税率请填百分比，如 6%。": [
  "保留四個表名和表頭，按值填報，不含公式。稅率請填百分比，如 6%。",
  "Keep all four sheet names and headers. Enter values only, with no formulas. Use a percentage for tax, e.g. 6%.",
  "4つのシート名と見出しを維持し、数式を使わず値を入力してください。税率は6%のように入力します。"
 ],
 "从表格粘贴": [
  "從表格貼上",
  "Paste a table",
  "表を貼り付け"
 ],
 "请连同标题行一起复制，可使用制表符或逗号分列": [
  "請連同標題列一起複製，以定位字元或逗號分欄。",
  "Include column headers. Separate fields with commas or tabs.",
  "見出し行を含め、タブまたはカンマ区切りで貼り付けてください。"
 ],
 "支持 UTF-8 或 GB18030 编码。每表最多 {0} 行，文件不超过 5 MB。示例表头可从「导出」获取。": [
  "支援 UTF-8 或 GB18030 編碼。每表最多 {0} 列，檔案上限 5 MB。範例欄名可從「匯出」取得。",
  "UTF-8 or GB18030. Up to {0} rows per sheet and 5 MB per file. Export a sheet for sample headers.",
  "UTF-8、GB18030に対応。各表{0}行、ファイル5 MBまで。見出しは「出力」で確認できます。"
 ],
 "预览粘贴内容": [
  "預覽貼上內容",
  "Preview pasted data",
  "貼り付け内容を確認"
 ],
 "请先选择文件或粘贴含列名的表格": [
  "請先選擇檔案或貼上含欄名的表格",
  "Choose a file or paste a table with headers.",
  "ファイルを選ぶか、見出し付きの表を貼り付けてください。"
 ],
 "单个文件不能超过 5 MB": [
  "單一檔案不可超過 5 MB",
  "The file must be 5 MB or smaller.",
  "ファイルは5 MB以下にしてください。"
 ],
 "导入整个项目": [
  "匯入整個專案",
  "Import project",
  "案件全体を取り込む"
 ],
 "项目「{0}」含 {1} 种物料、{2} 条点位需求、{3} 条报价。导入不会改动源文件。": [
  "專案「{0}」含 {1} 種物料、{2} 筆需求、{3} 筆報價。匯入不會變更來源檔案。",
  "“{0}” contains {1} items, {2} site requirements and {3} quote rows. The source file stays unchanged.",
  "「{0}」には資材{1}種、必要資材{2}件、見積{3}行があります。元ファイルは変更しません。"
 ],
 "导入项目": [
  "匯入專案",
  "Import project",
  "案件を取り込む"
 ],
 "替换「{0}」": [
  "取代「{0}」",
  "Replace “{0}”",
  "「{0}」を置き換える"
 ],
 "将用 {0} 条新记录替换对应表格，其他数据保留。": [
  "將用 {0} 條新紀錄替換對應表格，其他資料保留。",
  "Replace this sheet with {0} new records. Other sheets stay unchanged. ",
  "対象の表を新しい{0}件で置き換えます。他のデータは保持します。"
 ],
 "此文件只有表头，将清空本表。": [
  "此檔案只有表頭，將清空本表。",
  "Headers only. This will clear the sheet. ",
  "見出し行のみのため、この表を空にします。"
 ],
 "可撤销恢复。": [
  "可復原。",
  "You can undo this.",
  "取り消し可能です。"
 ],
 "导入本表": [
  "匯入此表",
  "Import sheet",
  "表を取り込む"
 ],
 "已导入{0}": [
  "已匯入{0}",
  "Imported {0}.",
  "「{0}」を取り込みました。"
 ],
 "操作失败，请重试": [
  "操作失敗，請重試",
  "Operation failed. Try again.",
  "処理に失敗しました。やり直してください。"
 ],
 "请选择四表 XLSX 样表、CSV 或 JSON 项目": [
  "請選擇四表 XLSX 樣表、CSV 或 JSON 專案",
  "Choose a four-sheet XLSX, CSV or project JSON file.",
  "4シートのXLSX、CSVまたは案件JSONを選んでください。"
 ],
 "正在读取文件…": [
  "正在讀取檔案…",
  "Reading file…",
  "読込中…"
 ],
 "重新选择文件": [
  "重新選擇檔案",
  "Choose another file",
  "ファイルを選び直す"
 ],
 "问题": [
  "問題",
  "Issue",
  "問題"
 ],
 "字段": [
  "欄位",
  "Field",
  "項目"
 ],
 "判定依据": [
  "判定依據",
  "Reason",
  "根拠"
 ],
 "建议": [
  "建議",
  "Suggested fix",
  "修正案"
 ],
 "规格": [
  "規格",
  "Specification",
  "仕様"
 ],
 "无法计算": [
  "無法計算",
  "Unavailable",
  "計算不可"
 ],
 "请先完善依据": [
  "請先完善依據",
  "Complete the reference tables first.",
  "基礎データを入力してください。"
 ],
 "请先完善清单依据和项目设置": [
  "請先完善清單依據和專案設定",
  "Complete the tables and project settings first.",
  "基礎データと案件設定を入力してください。"
 ],
 "当前核对通过": [
  "當前核對通過",
  "Verified",
  "照合済み"
 ],
 "当前有 {0} 处待复核": [
  "當前有 {0} 處待複核",
  "Open issues · {0}",
  "要確認 {0} 件"
 ],
 "按点位与标准价目核算": [
  "按點位與標準價目核算",
  "Calculated from site requirements and the price list",
  "設置先と標準価格に基づく計算"
 ],
 "物料 / 规格": [
  "物料 / 規格",
  "Item / dimensions",
  "資材 / 仕様"
 ],
 "含税金额": [
  "含稅金額",
  "Gross amount",
  "税込金額"
 ],
 "明细、税额、票面小写和大写均与依据一致。": [
  "明細、稅額、票面小寫和大寫均與依據一致。",
  "All rows, tax and the stated total in figures and Chinese words match the reference data.",
  "明細、税額、記載金額の数字と大字はすべて基礎データと一致します。"
 ],
 "位置 / 字段": [
  "位置 / 欄位",
  "Row / field",
  "行 / 項目"
 ],
 "原减应": [
  "原減應",
  "Difference",
  "元−基準"
 ],
 "判定与处理建议": [
  "判定與處理建議",
  "Reason and suggested fix",
  "判定と修正案"
 ],
 "修正前": [
  "修正前",
  "Before correction",
  "修正前"
 ],
 "当前": [
  "目前",
  "Current",
  "現在"
 ],
 "修正前差异": [
  "修正前差異",
  "Original differences",
  "修正前の差異"
 ],
 "当前复核结果": [
  "當前複核結果",
  "Current review",
  "現在の照合結果"
 ],
 "未填": [
  "未填",
  "Blank",
  "未入力"
 ],
 "人民币 · 元": [
  "人民幣 · 元",
  "Chinese yuan · CNY",
  "中国人民元 · CNY"
 ],
 "应算未税金额": [
  "應算未稅金額",
  "Expected net",
  "計算税抜額"
 ],
 "核算口径": [
  "核算口徑",
  "Calculation method",
  "計算方法"
 ],
 "单价未税。按面积以宽（米）× 高（米）× 数量 × 未税单价计，按件以数量 × 未税单价计。1 米为 1,000 毫米。行金额先四舍五入至分，再乘税率取分，逐行合计。差额按原值减应有值计算，已由输入变化解释的税额与合计归入联动影响。": [
  "單價未稅。按面積以寬（米）× 高（米）× 數量 × 未稅單價計，按件以數量 × 未稅單價計。1 米為 1,000 毫米。行金額先四舍五入至分，再乘稅率取分，逐列合計。差額按原值減應有值計算，已由輸入變化解釋的稅額與合計歸入聯動影響。",
  "All prices exclude tax. Area cost = width (m) × height (m) × quantity × price. Item cost = quantity × price. 1 m = 1,000 mm. Round net cost to 0.01 CNY per row, apply tax and round again, then sum. Differences equal quoted minus expected. Related tax and total changes are grouped with their cause.",
  "単価は税抜です。面積単価は幅（m）× 高さ（m）× 数量 × 単価、個数単価は数量 × 単価です。1 m は1,000 mmです。各行の税抜額と税額を順に0.01元へ四捨五入し、合算します。差額は元の値から基準値を引き、連動する税額と合計は原因にまとめます。"
 ],
 "结果供人工复核，正式使用前请确认现场规格、单价与税率。": [
  "結果供人工複核，正式使用前請確認現場規格、單價與稅率。",
  "For review. Confirm dimensions, prices and tax rate before use.",
  "使用前に仕様、単価、税率をご確認ください。"
 ],
 "尚有差异。应算金额按清单依据计算，请核实原始报价后再定稿。": [
  "尚有差異。應算金額按清單依據計算，請核實原始報價后再定稿。",
  "Differences remain. Check the original quote against the reference figures before approval.",
  "差異が残っています。基礎データに基づく計算額と元の見積を照合してから確定してください。"
 ],
 "尺衡物料报价核算　·　本地生成": [
  "尺衡物料報價核算 · 本機產生",
  "ChiHeng · Generated offline",
  "尺衡 資材見積 · オフライン作成"
 ],
 "共 {0} 条需求，{1} 个点位": [
  "共 {0} 條需求，{1} 個點位",
  "Requirements · {0}　Sites · {1}",
  "必要資材 {0} 件、設置先 {1} か所"
 ],
 "{0}票面小写 ¥{1}，大写 {2}{3}。": [
  "{0}票面小寫 ¥{1}，大寫 {2}{3}。",
  "{0} · Stated total CNY {1} · Chinese amount {2}{3}.",
  "{0}の記載額 {1} 元、大字 {2}{3}。"
 ],
 "，票面税率 {0}": [
  "，票面稅率 {0}",
  " · Quoted rate {0}",
  "、記載税率 {0}"
 ],
 "明细 ¥{0}（税额 ¥{1}），应算 ¥{2}，明细减应算 {3}。": [
  "明細 ¥{0}（稅額 ¥{1}），應算 ¥{2}，明細減應算 {3}。",
  "Line sum CNY {0} (tax CNY {1}) · Expected CNY {2} · Difference {3}.",
  "明細 {0} 元（税額 {1} 元）、計算額 {2} 元、差額 {3}。"
 ],
 "{0} 处": [
  "{0} 處",
  "{0}",
  "{0} 件"
 ],
 "尺衡换单示例.xlsx": [
  "尺衡範例.xlsx",
  "ChiHeng-template.xlsx",
  "尺衡テンプレート.xlsx"
 ],
 "编号缺失": [
  "編號缺失",
  "Missing ID",
  "ID不足"
 ],
 "多报": [
  "多報",
  "Extra item",
  "過剰計上"
 ],
 "重复": [
  "重複",
  "Duplicate",
  "重複"
 ],
 "填报无效": [
  "填報無效",
  "Invalid entry",
  "入力エラー"
 ],
 "尺寸": [
  "尺寸",
  "Dimensions",
  "寸法"
 ],
 "尺寸无效": [
  "尺寸無效",
  "Invalid size",
  "寸法エラー"
 ],
 "单价": [
  "單價",
  "Unit price",
  "単価"
 ],
 "漏项": [
  "漏項",
  "Missing item",
  "計上漏れ"
 ],
 "大写冲突": [
  "大寫沖突",
  "RMB mismatch",
  "大字の不一致"
 ],
 "空白": [
  "空白",
  "Blank",
  "空欄"
 ],
 "文字不符": [
  "文字不符",
  "Text differs",
  "表記不一致"
 ],
 "报价中缺失": [
  "報價中缺失",
  "Not quoted",
  "未計上"
 ],
 "计价单位仅支持件或㎡": [
  "計價單位僅支持件或㎡",
  "Use pcs or m² for the billing unit.",
  "単価単位は個または㎡です。"
 ],
 "尺寸单位仅支持 m 或 mm": [
  "尺寸單位僅支持 m 或 mm",
  "Use m or mm for dimensions.",
  "寸法単位は m または mm です。"
 ],
 "税率（%）": [
  "稅率（%）",
  "Tax rate (%)",
  "税率（%）"
 ],
 "单行含税金额超过 16 位整数范围，请拆单": [
  "單行含稅金額超過 16 位整數范圍，請拆單",
  "The row total exceeds 16 integer digits. Split the quote.",
  "行の税込額が整数16桁を超えます。見積を分けてください。"
 ],
 "金额超出大写转换范围": [
  "金額超出大寫轉換范圍",
  "The amount is too large for Chinese RMB wording.",
  "金額が大字変換の範囲を超えています。"
 ],
 "不能为空": [
  "不能為空",
  "Required",
  "必須項目です。"
 ],
 "不能包含控制字符": [
  "不能包含控制字元",
  "Control characters are not allowed.",
  "制御文字は使用できません。"
 ],
 "请先添加物料和未税单价": [
  "請先添加物料和未稅單價",
  "Add items and net prices first.",
  "資材と税抜単価を追加してください。"
 ],
 "请添加至少一条点位需求": [
  "請添加至少一條點位需求",
  "Add at least one site requirement.",
  "必要資材を1件以上追加してください。"
 ],
 "编号与第 {0} 行重复": [
  "編號與第 {0} 列重複",
  "ID duplicates row {0}.",
  "IDが{0}行目と重複しています。"
 ],
 "同一点位编号的名称需一致": [
  "同一點位編號的名稱需一致",
  "One site ID must have the same name throughout.",
  "同じ設置先IDには同じ名前を使用してください。"
 ],
 "标准价目中没有此编号": [
  "標準價目中沒有此編號",
  "Item ID not in the price list.",
  "標準価格表にこのIDがありません。"
 ],
 "与第 {0} 行点位和物料重复，请合并数量或拆分编号": [
  "與第 {0} 列點位和物料重複，請合并數量或拆分編號",
  "Same site and item as row {0}. Combine quantities or use distinct IDs.",
  "{0}行目と設置先・資材が同じです。数量をまとめるかIDを分けてください。"
 ],
 "按件物料不填尺寸，请清空宽、高和单位": [
  "按件物料不填尺寸，請清空寬、高和單位",
  "For unit pricing clear width, height and length unit.",
  "個数単価では幅、高さ、寸法単位を空欄にしてください。"
 ],
 "总金额超过 16 位整数范围，请拆单": [
  "總金額超過 16 位整數范圍，請拆單",
  "The grand total exceeds 16 integer digits. Split the quote.",
  "総額が整数16桁を超えます。見積を分けてください。"
 ],
 "原单税率须在 0% 至 100% 之间，最多两位小数": [
  "原單稅率須在 0% 至 100% 之間，最多兩位小數",
  "Use 0%–100% with up to two decimal places.",
  "記載税率は0～100%で小数第2位までです。"
 ],
 "与项目核定税率不符": [
  "與專案核定稅率不符",
  "Does not match the project tax rate.",
  "基準税率と一致しません。"
 ],
 "先确认适用税率，再逐行复核税额": [
  "先確認適用稅率，再逐列複核稅額",
  "Confirm the rate, then check tax on each row.",
  "適用税率を確認後、各行の税額を照合してください。"
 ],
 "点位与物料组合未列入点位需求": [
  "點位與物料組合未列入點位需求",
  "No requirement for this site and item.",
  "該当する設置先と資材の組み合わせがありません。"
 ],
 "核实编号，或移除此行": [
  "核實編號，或移除此行",
  "Check the IDs or remove the row.",
  "IDを確認するか、行を削除してください。"
 ],
 "第 {0}、{1} 行": [
  "第 {0}、{1} 列",
  "Rows {0} and {1}",
  "{0}、{1}行目"
 ],
 "只保留 1 行": [
  "只保留 1 列",
  "Keep one row",
  "1行のみ残す"
 ],
 "相同点位和物料组合只能出现一次": [
  "相同點位和物料組合只能出現一次",
  "Only one row is allowed per site and item.",
  "同じ設置先・資材の組は1行のみです。"
 ],
 "合并前核对重复行的各项原值": [
  "合并前核對重複行的各項原值",
  "Check both rows before merging.",
  "統合前に各行の元の値を確認してください。"
 ],
 "点位需求第 {0} 行": [
  "點位需求第 {0} 列",
  "Site requirements · Row {0}",
  "必要資材の{0}行目"
 ],
 "标准价目第 {0} 行": [
  "標準價目第 {0} 列",
  "Price list · Row {0}",
  "標準価格表の{0}行目"
 ],
 "标准价目第 {0} 行规定按{1}计价": [
  "標準價目第 {0} 列規定按{1}計價",
  "Price list row {0} uses {1}.",
  "価格表{0}行目の単位は{1}です。"
 ],
 "改为{0}": [
  "改為{0}",
  "Use {0}.",
  "{0}に変更してください。"
 ],
 "点位需求第 {0} 行，等值换算后逐边比对": [
  "點位需求第 {0} 列，等值換算后逐邊比對",
  "Requirements row {0}. Compare each dimension after conversion.",
  "必要資材の{0}行目と単位換算後の各辺を比較します。"
 ],
 "按点位尺寸修正宽高": [
  "按點位尺寸修正寬高",
  "Use the required width and height.",
  "指定の幅と高さに合わせてください。"
 ],
 "补全有效尺寸与单位": [
  "補全有效尺寸與單位",
  "Enter valid dimensions and length unit.",
  "正しい寸法と単位を入力してください。"
 ],
 "按件，不填尺寸": [
  "按件，不填尺寸",
  "Per item, no dimensions",
  "個数単価、寸法不要"
 ],
 "清空尺寸和长度单位": [
  "清空尺寸和長度單位",
  "Clear dimensions and length unit.",
  "寸法と単位を消去してください。"
 ],
 "按需求数量修正": [
  "按需求數量修正",
  "Use the required quantity.",
  "必要数量に合わせてください。"
 ],
 "标准价目第 {0} 行，未税口径": [
  "標準價目第 {0} 列，未稅口徑",
  "Price list row {0}, before tax.",
  "標準価格表の{0}行目の税抜単価です。"
 ],
 "采用标准未税单价": [
  "采用標準未稅單價",
  "Use the standard net price.",
  "標準税抜単価を適用してください。"
 ],
 "税额联动 {0} 元": [
  "稅額聯動 {0} 元",
  "Related tax change {0} CNY",
  "税額の連動差 {0} 元"
 ],
 "合计联动 {0} 元": [
  "合計聯動 {0} 元",
  "Related total change {0} CNY",
  "合計の連動差 {0} 元"
 ],
 "税额必须为非负金额，最多两位小数": [
  "稅額必須為非負金額，最多兩位小數",
  "Tax must be nonnegative with up to two decimals.",
  "税額は0以上、小数第2位までです。"
 ],
 "合计必须为非负金额，最多两位小数": [
  "合計必須為非負金額，最多兩位小數",
  "Total must be nonnegative with up to two decimals.",
  "合計は0以上、小数第2位までです。"
 ],
 "{0} 后取分": [
  "{0} 后取分",
  "{0}, rounded to 0.01 CNY",
  "{0} を0.01元に四捨五入"
 ],
 "按行未税金额重算税额": [
  "按行未稅金額重算稅額",
  "Recalculate tax from the row net.",
  "行の税抜額から税額を再計算してください。"
 ],
 "按未税金额加税额修正": [
  "按未稅金額加稅額修正",
  "Add net and tax.",
  "税抜額に税額を加えてください。"
 ],
 "按原单税率可解释 {0} 行税额、{1} 行合计": [
  "按原單稅率可解釋 {0} 列稅額、{1} 列合計",
  "Quoted rate explains tax on {0} rows and totals on {1} rows.",
  "元の税率により税額{0}行、合計{1}行の差が説明できます。"
 ],
 "点位需求第 {0} 行未匹配报价": [
  "點位需求第 {0} 列未匹配報價",
  "No quote for requirements row {0}.",
  "必要資材の{0}行目の見積がありません。"
 ],
 "补录物料及金额": [
  "補錄物料及金額",
  "Add the item and its amount.",
  "資材と金額を追加入力してください。"
 ],
 "票面合计随明细联动": [
  "票面合計隨明細聯動",
  "The stated total follows the line sum.",
  "記載合計は明細と連動します。"
 ],
 "请填写非负金额，最多两位小数": [
  "請填寫非負金額，最多兩位小數",
  "Enter a nonnegative amount with up to two decimals.",
  "0以上、小数第2位までの金額を入力してください。"
 ],
 "按应算含税金额逐行相加": [
  "按應算含稅金額逐列相加",
  "Sum expected gross amounts by row.",
  "各行の計算税込額を合算します。"
 ],
 "按核定合计修正小写": [
  "按核定合計修正小寫",
  "Use the verified total in figures.",
  "記載の数字を計算合計に合わせてください。"
 ],
 "大写随票面联动": [
  "大寫隨票面聯動",
  "Chinese wording follows the stated total.",
  "大字表記は記載合計と連動します。"
 ],
 "原单大小写不符，大写与应算一致": [
  "原單大小寫不符，大寫與應算一致",
  "Wording matches the calculation but differs from the quoted figures.",
  "大字は計算額と一致しますが、元の数字と異なります。"
 ],
 "票面大小写一致，但与核算值不符": [
  "票面大小寫一致，但與核算值不符",
  "Figures and words agree but differ from the calculated amount.",
  "数字と大字は一致しますが、計算額と異なります。"
 ],
 "原单大写与应算合计不符": [
  "原單大寫與應算合計不符",
  "Chinese RMB wording differs from the calculated total.",
  "元の大字と計算合計が異なります。"
 ],
 "采用核算大写并核对票面小写": [
  "采用核算大寫并核對票面小寫",
  "Use calculated Chinese wording and check the figures.",
  "計算した大字を使用し、数字を確認してください。"
 ],
 "请先修正点位、价目或税率": [
  "請先修正點位、價目或稅率",
  "Correct sites, prices or tax rate first.",
  "設置先、価格または税率を先に修正してください。"
 ],
 "当前差异已变动，请重新核对": [
  "當前差異已變動，請重新核對",
  "Differences have changed. Run the check again.",
  "差異が変わりました。再照合してください。"
 ],
 "修正原单税率": [
  "修正原單稅率",
  "Correct the quoted tax rate",
  "元の税率を修正"
 ],
 "只更新票面税率，原单中的行税额和合计保留，随后逐行复核。": [
  "只更新票面稅率，原單中的列稅額和合計保留，隨后逐列複核。",
  "Only the quoted rate changes. Row tax and totals stay available for further review.",
  "記載税率のみ更新します。各行の税額と合計はそのまま残し、続けて照合します。"
 ],
 "修正票面大小写": [
  "修正票面大小寫",
  "Correct stated amount and wording",
  "記載金額の数字と大字を修正"
 ],
 "用核定金额及大写更新票面，保留所有报价行。": [
  "用核定金額及大寫更新票面，保留所有報價行。",
  "Update the stated amount and Chinese wording. Keep all quote rows.",
  "記載金額と大字を更新し、見積行はすべて残します。"
 ],
 "请重新核对后再选择差异": [
  "請重新核對后再選擇差異",
  "Rerun the check and select a difference.",
  "照合し直して差異を選んでください。"
 ],
 "已达 {0} 行，请先处理多报或重复行": [
  "已達 {0} 列，請先處理多報或重複行",
  "Limit of {0} rows reached. Resolve extra or duplicate rows first.",
  "上限の{0}行です。先に余分な行や重複を処理してください。"
 ],
 "补录漏项": [
  "補錄漏項",
  "Add missing item",
  "計上漏れを追加"
 ],
 "在原单末尾新增 1 行，使用点位规格、标准单价和核定税额。": [
  "在原單末尾新增 1 列，使用點位規格、標準單價和核定稅額。",
  "Append a row with the required dimensions, standard price and calculated tax.",
  "指定の仕様、標準単価、計算税額で末尾に1行追加します。"
 ],
 "合并并修正重复行": [
  "合并并修正重複行",
  "Merge and correct duplicates",
  "重複行を統合して修正"
 ],
 "修正本项报价": [
  "修正本項報價",
  "Correct this item",
  "この資材を修正"
 ],
 "用清单核定的整行替换原单第 {0} 行，包含规格、数量、单价、税额与合计。": [
  "用清單核定的整行替換原單第 {0} 列，包含規格、數量、單價、稅額與合計。",
  "Replace quote row {0} with the reference dimensions, quantity, price, tax and total.",
  "元の{0}行目を基準の仕様、数量、単価、税額、合計に置き換えます。"
 ],
 "同时移除这个组合的 {0} 条重复报价。": [
  "同時移除這個組合的 {0} 條重複報價。",
  "Remove {0} duplicate rows for this site and item.",
  "同じ設置先と資材の重複{0}行も削除します。"
 ],
 "移除未匹配行": [
  "移除未匹配行",
  "Remove unmatched row",
  "該当しない行を削除"
 ],
 "将移除原单第 {0} 行。如果只是编号错填，请取消并定位到原单更正。": [
  "將移除原單第 {0} 列。如果只是編號錯填，請取消并定位到原單更正。",
  "Remove row {0}. If an ID is wrong, cancel and use Locate to correct the original.",
  "元の{0}行目を削除します。IDの誤りの場合は取り消し、「移動」で元の行を修正してください。"
 ],
 "最多 {0} 个字符": [
  "最多 {0} 個字元",
  "Maximum {0} characters.",
  "最大{0}文字です。"
 ],
 "{0}不能为空": [
  "{0}不能為空",
  "{0} is required.",
  "{0}は必須です。"
 ],
 "{0}不能为负数": [
  "{0}不能為負數",
  "{0} cannot be negative.",
  "{0}は負数にできません。"
 ],
 "{0}请填写十进制数": [
  "{0}請填寫十進制數",
  "Enter a decimal number for {0}.",
  "{0}は10進数で入力してください。"
 ],
 "{0}最多 {1} 位小数": [
  "{0}最多 {1} 位小數",
  "{0} accepts up to {1} decimal places.",
  "{0}は小数第{1}位までです。"
 ],
 "{0}必须为整数": [
  "{0}必須為整數",
  "{0} must be an integer.",
  "{0}は整数で入力してください。"
 ],
 "{0}不能超过 {1}": [
  "{0}不能超過 {1}",
  "{0} must not exceed {1}.",
  "{0}の上限は{1}です。"
 ],
 "{0}必须大于零": [
  "{0}必須大于零",
  "{0} must be positive.",
  "{0}には0より大きな値を入力してください。"
 ],
 "{0} 个百分点": [
  "{0} 個百分點",
  "{0} pp",
  "{0} ポイント"
 ],
 "{0} 元": [
  "{0} 元",
  "{0} CNY",
  "{0} 元"
 ],
 "{0} 件": [
  "{0} 件",
  "{0} pcs",
  "{0} 個"
 ],
 "宽{0} mm": [
  "寬{0} mm",
  "W {0} mm",
  "幅 {0} mm"
 ],
 "高{0} mm": [
  "高{0} mm",
  "H {0} mm",
  "高さ {0} mm"
 ],
 "{0} 需要文本或有限数字，大额请用字符串": [
  "{0} 需要文本或有限數字，大額請用字元串",
  "{0} requires text or a finite number. Use text for large values.",
  "{0}には文字列か有限の数値を入力してください。大きな値は文字列にします。"
 ],
 "{0} 超过 180 个字符": [
  "{0} 超過 180 個字元",
  "{0} exceeds 180 characters.",
  "{0}が180文字を超えています。"
 ],
 "{0}第 {1} 行格式错误": [
  "{0}第 {1} 列格式錯誤",
  "{0} row {1} has an invalid format.",
  "{0}の{1}行目の形式が無効です。"
 ],
 "项目缺少 name 或 rate，请使用本工具导出的项目文件": [
  "專案缺少 name 或 rate，請使用本工具匯出的專案檔案",
  "Missing name or rate. Use a project file exported by this tool.",
  "name または rate がありません。このツールで保存した案件ファイルを使用してください。"
 ],
 "缺少 {0} 数据表": [
  "缺少 {0} 資料表",
  "Missing table {0}.",
  "{0}の表がありません。"
 ],
 "{0}超出 {1} 行，请拆单导入": [
  "{0}超出 {1} 列，請拆單匯入",
  "{0} exceeds {1} rows. Split the file.",
  "{0}が{1}行を超えています。分割してください。"
 ],
 "此浏览器不支持精确读取长数字，请把金额和编号用双引号包起来": [
  "此瀏覽器不支持精確讀取長數字，請把金額和編號用雙引號包起來",
  "This browser may round long numbers. Put amounts and IDs in double quotes.",
  "このブラウザーでは長い数値を正確に読めません。金額とIDを二重引用符で囲んでください。"
 ],
 "JSON 内容损坏，请检查文件或重新导出": [
  "JSON 內容損壞，請檢查檔案或重新匯出",
  "Invalid JSON. Check the file or export it again.",
  "JSONが無効です。ファイルを確認するか再出力してください。"
 ],
 "修正前记录的核算依据无效": [
  "修正前紀錄的核算依據無效",
  "The original snapshot contains invalid input data.",
  "修正前の記録に無効な基礎データがあります。"
 ],
 "单元格超过 180 个字符": [
  "儲存格超過 180 個字元",
  "A cell exceeds 180 characters.",
  "セルが180文字を超えています。"
 ],
 "列数过多，请使用示例表头": [
  "欄數過多，請使用範例表頭",
  "Too many columns. Use the sample headers.",
  "列が多すぎます。テンプレートの見出しを使用してください。"
 ],
 "最多导入 {0} 行明细": [
  "最多匯入 {0} 列明細",
  "Import up to {0} rows.",
  "取込上限は{0}行です。"
 ],
 "第 {0} 行引号位置不正确": [
  "第 {0} 列引號位置不正確",
  "Misplaced quote on row {0}.",
  "{0}行目の引用符の位置が不正です。"
 ],
 "CSV 引号未闭合": [
  "CSV 引號未閉合",
  "Unclosed CSV quote.",
  "CSVの引用符が閉じていません。"
 ],
 "文件为空，请先导出示例表头": [
  "檔案為空，請先匯出範例表頭",
  "Empty file. Export a sheet to get sample headers.",
  "空のファイルです。見出し付きの表を出力してください。"
 ],
 "找不到匹配表头，请导出 CSV，保留列名后再导入": [
  "找不到匹配表頭，請匯出 CSV，保留列名后再匯入",
  "Unknown headers. Export a CSV and keep its column names.",
  "見出しが一致しません。CSVを出力し、列名を変えずに取り込んでください。"
 ],
 "原单汇总应有且仅有一行": [
  "原單彙總應有且僅有一行",
  "Quote summary must contain exactly one row.",
  "見積概要は1行のみにしてください。"
 ],
 "第 {0} 行列数与表头不一致": [
  "第 {0} 列欄數與表頭不一致",
  "The column count on row {0} differs from the header.",
  "{0}行目の列数が見出しと一致しません。"
 ],
 "工作簿含不支持的 XML 声明": [
  "活頁簿含不支持的 XML 聲明",
  "Unsupported XML declaration in workbook.",
  "未対応のXML宣言があります。"
 ],
 "工作簿结构损坏，请另存为 XLSX 后重试": [
  "活頁簿結構損壞，請另存為 XLSX 后重試",
  "Invalid workbook. Save as XLSX and retry.",
  "ブックが破損しています。XLSXで保存し直してください。"
 ],
 "缺少工作簿组件，请使用随附 XLSX 样表": [
  "缺少活頁簿組件，請使用隨附 XLSX 樣表",
  "Missing workbook parts. Use the supplied XLSX template.",
  "ブックの一部がありません。付属のXLSXを使用してください。"
 ],
 "单个工作表解压后超过 6 MB，请删除空白格式行或拆单": [
  "單個工作表解壓后超過 6 MB，請刪除空白格式列或拆單",
  "A sheet exceeds 6 MB uncompressed. Remove unused rows or split it.",
  "展開後のシートが6 MBを超えます。空行を削除するか分割してください。"
 ],
 "无法解压工作表，请检查文件": [
  "無法解壓工作表，請檢查檔案",
  "Cannot extract the sheet. Check the file.",
  "シートを展開できません。ファイルを確認してください。"
 ],
 "含公式的单元格不能作为原始依据，请复制并粘贴为值": [
  "含公式的儲存格不能作為原始依據，請復制并貼上為值",
  "Formulas are not accepted. Paste values only.",
  "数式は使用できません。値のみを貼り付けてください。"
 ],
 "共享文本索引无效": [
  "共享文本索引無效",
  "Invalid shared string reference.",
  "共有文字列の参照が無効です。"
 ],
 "请先处理工作表中的错误值": [
  "請先處理工作表中的錯誤值",
  "Resolve spreadsheet errors first.",
  "先にシート内のエラーを修正してください。"
 ],
 "仅支持数字和文本单元格": [
  "僅支持數字和文本儲存格",
  "Only numeric and text cells are supported.",
  "数値と文字列のセルのみ使用できます。"
 ],
 "{0}含有太多格式行，请清理后重试": [
  "{0}含有太多格式行，請清理后重試",
  "Too many formatted rows on {0}. Remove unused rows.",
  "{0}に書式付きの行が多すぎます。不要な行を削除してください。"
 ],
 "{0}存在表头外数据，请保留模板列": [
  "{0}存在表頭外資料，請保留範本列",
  "Data outside template columns on {0}.",
  "{0}の見出し外にデータがあります。"
 ],
 "{0}存在重复单元格": [
  "{0}存在重複儲存格",
  "Duplicate cells on {0}.",
  "{0}に重複セルがあります。"
 ],
 "请恢复「{0}」的表头列名": [
  "請還原「{0}」的表頭欄名",
  "Restore the column names in “{0}”.",
  "「{0}」の列名を元に戻してください。"
 ],
 "{0}缺少表头": [
  "{0}缺少表頭",
  "Missing headers on {0}.",
  "{0}に見出しがありません。"
 ],
 "{0}超过 {1} 行，请拆单": [
  "{0}超過 {1} 列，請拆單",
  "{0} exceeds {1} rows. Split the file.",
  "{0}が{1}行を超えています。分割してください。"
 ],
 "未找到随包的 XLSX 组件，请完整解压或使用 CSV": [
  "未找到隨包的 XLSX 組件，請完整解壓或使用 CSV",
  "XLSX reader missing. Extract the entire folder or use CSV.",
  "XLSX読込機能がありません。すべて展開するかCSVを使用してください。"
 ],
 "无法读取 XLSX 文件，请检查压缩格式或移除密码保护": [
  "無法讀取 XLSX 檔案，請檢查壓縮格式或移除密碼保護",
  "Cannot open XLSX. Check the format or remove password protection.",
  "XLSXを開けません。形式を確認するかパスワード保護を解除してください。"
 ],
 "仅支持不含宏、嵌入对象及外部数据的四表样例": [
  "僅支持不含巨集、嵌入對象及外部資料的四表範例",
  "Use the four-sheet template without macros, embedded objects or external data.",
  "マクロ、埋め込み、外部データのない4シートのテンプレートを使用してください。"
 ],
 "工作簿包含外部引用": [
  "活頁簿包含外部引用",
  "External workbook links are not supported.",
  "外部参照は使用できません。"
 ],
 "工作表路径不符合 XLSX 模板": [
  "工作表路徑不符合 XLSX 範本",
  "Sheet paths do not match the XLSX template.",
  "シートのパスがXLSXテンプレートと一致しません。"
 ],
 "请选择包含原单汇总、标准价目、点位需求和原始报价的四表样例": [
  "請選擇包含原單彙總、標準價目、點位需求和原始報價的四表範例",
  "Use the four-sheet template with Quote summary, Price list, Site requirements and Original quote.",
  "見積概要、標準価格表、設置先別の必要資材、元の見積の4シートを使用してください。"
 ],
 "没有找到「{0}」，请保留样表名称": [
  "沒有找到「{0}」，請保留樣表名稱",
  "Missing sheet “{0}”. Keep template sheet names.",
  "「{0}」シートがありません。名前は変更しないでください。"
 ],
 "工作表包含超链接，请保留纯文本": [
  "工作表包含超鏈接，請保留純文本",
  "Remove hyperlinks and keep plain text.",
  "リンクを削除し、テキストのみを残してください。"
 ],
 "原单汇总应包含一条记录": [
  "原單彙總應包含一條紀錄",
  "Quote summary requires one record.",
  "見積概要のデータは1行にしてください。"
 ],
 "请按百分比填写原单汇总中的税率，例如 6%，最多两位小数": [
  "請按百分比填寫原單彙總中的稅率，例如 6%，最多兩位小數",
  "Enter the tax rate as a percentage, e.g. 6%, with up to two decimals.",
  "税率は6%のように、小数第2位までの百分率で入力してください。"
 ],
 "01　独立核对": [
  "01　獨立核對",
  "01　Match rows",
  "01　照合の基準"
 ],
 "02　逐行四舍五入": [
  "02　逐列四舍五入",
  "02　Round each row",
  "02　行ごとの四捨五入"
 ],
 "03　精度与范围": [
  "03　精度與范圍",
  "03　Precision and limits",
  "03　桁数と範囲"
 ],
 "04　大小写与差额": [
  "04　大小寫與差額",
  "04　Chinese RMB wording and differences",
  "04　金額表記と差額"
 ],
 "05　税率核对": [
  "05　稅率核對",
  "05　Check the tax rate",
  "05　税率の照合"
 ],
 "06　人工复核": [
  "06　人工複核",
  "06　Review and approve",
  "06　手動確認"
 ],
 "01　准备依据": [
  "01　準備依據",
  "01　Enter reference data",
  "01　基礎データの準備"
 ],
 "02　比对原单": [
  "02　比對原單",
  "02　Enter the original quote",
  "02　元の見積の入力"
 ],
 "03　追溯与修正": [
  "03　追溯與修正",
  "03　Investigate and correct",
  "03　確認と修正"
 ],
 "04　离线留档": [
  "04　離線留檔",
  "04　Save offline",
  "04　オフライン保存"
 ],
 "以点位编号和物料编号共同匹配，区分大小写，忽略首尾空格。相同点位和物料只能有一条需求。同一物料不同规格可分配独立编号。": [
  "以點位編號和物料編號共同匹配，區分大小寫，忽略首尾空格。相同點位和物料只能有一條需求。同一物料不同規格可分配獨立編號。",
  "Rows are matched by site ID and item ID. IDs are case-sensitive and outer spaces are ignored. Use one requirement per pair. Give different specifications distinct item IDs.",
  "設置先IDと資材IDの組で照合します。大文字と小文字を区別し、前後の空白は無視します。組ごとに1行とし、仕様が異なる場合は別の資材IDを使います。"
 ],
 "面积以宽 × 高换算成平方米，1 米等于 1,000 毫米。未税金额为计费量 × 单价，按行取分。税额按行未税金额 × 税率再取分。含税金额为两者相加，最后全单汇总。": [
  "面積以寬 × 高換算成平方米，1 米等于 1,000 毫米。未稅金額為計費量 × 單價，按行取分。稅額按行未稅金額 × 稅率再取分。含稅金額為兩者相加，最后全單匯總。",
  "Width × height gives the area in square metres. 1 m = 1,000 mm. For each row, round billable quantity × net price to 0.01 CNY, then multiply by the tax rate and round again. Add net and tax, then sum the rows.",
  "幅 × 高さを平方メートルに換算します。1 m は1,000 mmです。行ごとに請求数量 × 税抜単価を0.01元に四捨五入し、税率を掛けた税額も同様に丸めます。税抜額と税額を足して合計します。"
 ],
 "单价最多四位小数，税率及填报金额最多两位。数量为 1 到 999,999 的整数。米和毫米分别支持六位和三位小数，长度须为正且不超过 10,000 米。按件时尺寸留空。": [
  "單價最多四位小數，稅率及填報金額最多兩位。數量為 1 到 999,999 的整數。米和毫米分別支持六位和三位小數，長度須為正且不超過 10,000 米。按件時尺寸留空。",
  "Net prices accept 4 decimals, rates and totals 2. Quantities are whole numbers from 1 to 999,999. Use up to 6 decimals for m or 3 for mm. Length must be positive and at most 10,000 m. Leave dimensions blank for unit pricing.",
  "単価は小数第4位、税率と金額は第2位までです。数量は1〜999,999の整数、長さは0より大きく10,000 m以下です。m は小数第6位、mm は第3位までです。個数単価では寸法を空欄にします。"
 ],
 "差额按原值减应有值计算。大写按含税合计生成，兼容「人民币」前缀、圆与元、正与整以及角后可选的整。可由尺寸、数量、单价或税额完全解释的金额差归为联动，不重复计数。": [
  "差額按原值減應有值計算。大寫按含稅合計生成，兼容「人民幣」前綴、圓與元、正與整以及角后可選的整。可由尺寸、數量、單價或稅額完全解釋的金額差歸為聯動，不重複計數。",
  "Difference = quoted minus expected. The total including tax determines the Chinese financial numerals. The checker accepts 人民币 as a prefix, 圆 or 元, 正 or 整, and optional 整 after 角. Changes explained by dimensions, quantity, price or tax are grouped with their cause.",
  "差額は元の金額から計算額を引いた値です。税込合計を人民元の大字で表示します。接頭辞「人民币」、円の表記「圆・元」、末尾「正・整」、角の後の「整」の有無を許容します。寸法、数量、単価、税額に連動する差異は重複集計しません。"
 ],
 "项目税率是核算依据，单张报价只用一档税率。原单若另列税率，可在原始报价中填写。错率引起的行税额与合计只计一次，其他填错仍单列。": [
  "專案稅率是核算依據，單張報價只用一檔稅率。原單若另列稅率，可在原始報價中填寫。錯率引起的列稅額與合計只計一次，其他填錯仍單列。",
  "One reference tax rate applies to the whole project. You may enter the quoted rate separately. Consequences of one rate error count once. Other errors are listed individually.",
  "案件全体に1つの基準税率を使います。元の見積に税率があれば別に入力できます。税率の誤りで生じた差異は1件にまとめ、独立した誤りは個別に表示します。"
 ],
 "实际适用税率由使用者确认。点击「处理」只重建选中组合。按依据修正会重建整单。保存本轮首次修正前的快照，若需保留中间版本请分次导出项目。": [
  "實際適用稅率由使用者確認。點擊「處理」只重建選中組合。按依據修正會重建整單。儲存本輪首次修正前的快照，若需保留中間版本請分次匯出專案。",
  "Confirm the applicable rate yourself. Fix updates one site and item pair. Fix all rebuilds the entire quote. The first original is retained. Export interim versions separately.",
  "適用税率は利用者がご確認ください。「修正」は選択した組のみ、「一括修正」は見積全体を再作成します。初回修正前の記録は残ります。中間版は個別に保存してください。"
 ],
 "从空白开始或切换样例，在「点位与价格」录入标准价目，再按位置填写物料和数量。点击项目名称旁的编辑按钮设置税率。": [
  "從空白開始或切換範例，在「點位與價格」錄入標準價目，再按位置填寫物料和數量。點擊專案名稱旁的編輯按鈕設定稅率。",
  "Start a new project or choose an example. In Sites & prices, enter net prices and quantities by site. Use the edit icon beside the project name to set tax.",
  "新規作成またはサンプルを選択します。「設置先と単価」で標準価格、資材と数量を登録し、案件名横の編集ボタンで税率を設定します。"
 ],
 "在「原始报价」将原单的尺寸、单价、税额、含税合计及大写照录，也可导入本地文件。没有原单时，可按依据生成一份新报价。": [
  "在「原始報價」將原單的尺寸、單價、稅額、含稅合計及大寫照錄，也可匯入本地檔案。沒有原單時，可按依據生成一份新報價。",
  "In Original quote, enter the original dimensions, prices, tax, totals and Chinese wording as stated, or import a local file. With no original, build a quote from your inputs.",
  "「元の見積」に寸法、単価、税額、税込合計、大字を原文どおり入力するか、ファイルを取り込みます。元の見積がなければ基礎データから作成できます。"
 ],
 "点击「核对报价」，沿「定位」核实原值，点击「处理」对照清单、确认单项修正，也可人工确认整单重建。展开「核算明细」中的行可检查计算式。": [
  "點擊「核對報價」，沿「定位」核實原值，點擊「處理」對照清單、確認單項修正，也可人工確認整單重建。展開「核算明細」中的行可檢查計算式。",
  "Choose Check quote. Locate opens the entry. Fix previews one correction. You can also approve a complete rebuild. Expand a row in Calculations to see its formula.",
  "「見積を照合」を押し、「移動」で元の値を確認します。「修正」で個別に変更するか、一括修正を確定します。「計算明細」の行を開くと計算式を確認できます。"
 ],
 "导出 JSON 在本机恢复项目，或用 CSV 与表格软件交换。报价单和差异清单为独立网页，打开后按 Ctrl + P 可打印或另存为 PDF。页面不自动保存报价。": [
  "匯出 JSON 在本機還原專案，或用 CSV 與表格軟體交換。報價單和差異清單為獨立網頁，打開后按 Ctrl + P 可打印或另存為 PDF。頁面不自動儲存報價。",
  "Export JSON to reopen the project or CSV to work with spreadsheets. Open an exported quote or review and press Ctrl + P to print or save as PDF. Quotes are not autosaved.",
  "案件を再開するにはJSONで保存します。表計算ソフトにはCSVが使えます。出力した見積書や差異一覧は Ctrl + P で印刷またはPDF保存できます。見積は自動保存されません。"
 ]
};
if(typeof module==='object'&&module.exports) module.exports=strings;else root.ChiDictionary=strings;
})(globalThis);
