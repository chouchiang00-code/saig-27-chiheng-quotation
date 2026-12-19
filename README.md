# 尺衡 · 物料清单和报价自动核算

[SQLite 数据库版启动与数据说明](DATABASE.md)

SAIG 第 27 题。用标准价目表和点位需求复算报价，逐项指出原单的尺寸、单价、数量、税额、重复与漏项问题。支持简体中文、繁體中文、English、日本語。

## 本地运行

1. [下载源码 ZIP](https://github.com/chouchiang00-code/saig-27-chiheng-quotation/archive/refs/heads/main.zip) 并完整解压。
2. 用 Chrome 或 Edge 打开根目录的 [index.html](index.html)。Windows 也可以双击 `启动尺衡.cmd`。
3. 在内置模拟项目中点「核对报价」，跟随「定位」检查差异。可以先确认一处修正，再撤销，核对原单和应算值的变化。

网页使用本地脚本与样表，无需联网、账号或 API 密钥。若本机限制直接打开脚本，可使用 Node.js 24 或以上版本执行 `node local.cjs`，访问终端给出的回环地址。

## 复核样例

- **简单算例**　2 米 × 3 米 × 2 块 × 50 元/平方米，未税 600 元。示例税率 6% 时税额 36 元，含税 636 元，大写陆佰叁拾陆元整。
- **差异复核**　默认市集项目包含五处预置差异。点位需求和标准价目保持独立，避免把整行漏报当成正确报价。
- **Excel 换单**　从「导入」下载四表样例，或直接打开 [sample.xlsx](sample.xlsx)。四种界面语言共用这份简体中文模拟样表，保留表名与表头即可。样表导入后应算 10,583.62 元。

核算按行取分后汇总，详细精度、导入限制、审计和导出方法见[启动说明](启动说明.md)。关闭页面前请导出项目存档。仓库只含模拟数据，请勿将真实报价、客户文件或导出的项目档案提交到仓库。

## 自测

在仓库根目录执行以下命令。前两项分别使用 Node.js 24+ 和 Python 3.9+（需要能执行 `node`）。浏览器回归另需可由 Node 解析的 Playwright 和本机 Chrome。

```sh
node --test tests/engine.test.cjs
python tests/decimal_check.py
node tests/browsers.cjs
```

核心核算见 [engine.js](engine.js)，文件导入见 [files.js](files.js) 与 [workbook.js](workbook.js)，多语界面和导出见 [i18n.js](i18n.js) 与 [output.js](output.js)。内置 JSZip 和 pako 的许可保留在 [vendor](vendor) 目录。
