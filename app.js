const STORAGE_KEY = "factory_erp_local_v1";

const initialState = {
  user: null,
  lang: "zh",
  activeModule: "dashboard",
  search: "",
  dailyReportDate: "",
  modal: null,
  toast: "",
  data: {
    partNumbers: [],
    materials: [
      { id: "M-1001", name: "铝型材 A12", category: "原材料", stock: 860, unit: "kg", safety: 300, warehouse: "一号仓" },
      { id: "M-1002", name: "控制板 P8", category: "电子件", stock: 124, unit: "pcs", safety: 180, warehouse: "电子仓" },
      { id: "M-1003", name: "包装纸箱 45L", category: "包材", stock: 620, unit: "pcs", safety: 400, warehouse: "包材仓" },
      { id: "P-2001", name: "智能泵总成", category: "成品", stock: 74, unit: "台", safety: 50, warehouse: "成品仓" }
    ],
    sales: [
      { id: "SO-240601", customer: "华东机电", product: "智能泵总成", qty: 50, amount: 158000, status: "生产中", due: "2026-06-25" },
      { id: "SO-240602", customer: "南方制造", product: "智能泵总成", qty: 20, amount: 63200, status: "待发货", due: "2026-06-20" },
      { id: "SO-240603", customer: "恒远设备", product: "控制柜套件", qty: 16, amount: 89600, status: "已完成", due: "2026-06-12" }
    ],
    purchases: [
      { id: "PO-240611", supplier: "联创电子", material: "控制板 P8", qty: 300, amount: 45600, status: "已下单", due: "2026-06-21" },
      { id: "PO-240612", supplier: "盛达铝业", material: "铝型材 A12", qty: 500, amount: 18500, status: "待入库", due: "2026-06-18" }
    ],
    production: [
      { id: "MO-240616", product: "智能泵总成", plan: 60, done: 36, line: "装配一线", status: "生产中", due: "2026-06-24" },
      { id: "MO-240617", product: "控制柜套件", plan: 18, done: 18, line: "电气二线", status: "已完工", due: "2026-06-17" }
    ],
    dailyReports: [
      { id: "DR-240617", materialNo: "P-2001", date: "2026-06-17", shift: "白班", line: "装配一线", product: "智能泵总成", plan: 60, output: 52, defects: 2, downtime: 35, leader: "张主管", note: "控制板到料延迟，下午已恢复。" },
      { id: "DR-240616", materialNo: "P-2002", date: "2026-06-16", shift: "夜班", line: "电气二线", product: "控制柜套件", plan: 20, output: 18, defects: 1, downtime: 10, leader: "陈主管", note: "设备运行稳定。" }
    ],
    quality: [
      { id: "QC-240610", item: "控制板 P8", type: "来料检验", result: "合格", bad: 0, inspector: "李工" },
      { id: "QC-240611", item: "智能泵总成", type: "成品检验", result: "返工", bad: 2, inspector: "王工" }
    ]
  }
};

let state = loadState();

const LANGUAGES = [
  ["zh", "中文"],
  ["th", "ไทย"],
  ["en", "EN"]
];

const I18N = {
  zh: {
    "app.title": "工厂 ERP 本地系统",
    "app.subtitle": "把销售、采购、库存、生产和质量检验放在同一个工作台里，先跑起来，再按你的真实流程继续加功能。",
    "app.brand": "工厂管理系统",
    "login.title": "登录工作台",
    "login.hint": "本地演示版不连接服务器，数据保存在当前浏览器。",
    "login.username": "用户名",
    "login.role": "角色",
    "login.enter": "进入系统",
    "login.demo": "账号可随便填写。后续如果要做成多人正式系统，再接数据库、权限和服务器部署。",
    "nav.dashboard": "总览",
    "nav.sales": "销售订单",
    "nav.purchases": "采购订单",
    "nav.inventory": "库存物料",
    "nav.production": "生产工单",
    "nav.dailyReports": "生产部每日生产报表",
    "nav.quality": "质量检验",
    "search.placeholder": "搜索订单、物料、客户、供应商",
    "action.logout": "退出",
    "action.open": "打开",
    "action.edit": "编辑",
    "action.delete": "删除",
    "action.close": "关闭",
    "action.cancel": "取消",
    "action.save": "保存",
    "action.exportData": "导出数据",
    "action.exportDailyReports": "导出日报CSV",
    "action.importData": "导入数据",
    "toast.deleted": "记录已删除",
    "toast.saved": "保存成功",
    "toast.exported": "数据已导出",
    "toast.dailyReportsExported": "生产日报已导出",
    "toast.imported": "数据已导入",
    "warning.importFailed": "导入失败，请选择正确的ERP备份文件。",
    "warning.noDailyReports": "没有可导出的生产日报",
    "toast.partNumberSaved": "零件编号已保存",
    "toast.partNumberCalled": "已调用ERP零件编号",
    "warning.partNumberDuplicate": "Part NO 重复啦",
    "partNumber.erpSelect": "调用ERP零件编号",
    "partNumber.choose": "请选择零件编号",
    "partNumber.manualInput": "手动新增零件编号",
    "dashboard.title": "经营总览",
    "dashboard.desc": "今天是 {date}，这里汇总工厂当前最需要关注的业务。",
    "dashboard.newSales": "新建销售订单",
    "dashboard.productionProgress": "生产进度",
    "dashboard.viewWorkOrders": "查看工单",
    "dashboard.todos": "待处理事项",
    "todo.lowStock": "低库存物料",
    "todo.noLowStock": "暂无低库存预警",
    "todo.pendingShipment": "待发货销售单",
    "todo.pendingReceipt": "待入库采购单",
    "todo.shipmentDesc": "{count} 张订单需要安排出库",
    "todo.receiptDesc": "{count} 张采购单等待收货",
    "metric.salesAmount": "销售金额",
    "metric.purchaseAmount": "采购金额",
    "metric.lowStock": "低库存预警",
    "metric.activeProduction": "生产中工单",
    "unit.items": "项",
    "unit.orders": "张",
    "module.dataList": "数据列表",
    "module.rows": "条",
    "module.empty": "没有找到匹配记录",
    "search.title": "搜索结果",
    "search.desc": "显示所有模块中符合“{query}”的记录。",
    "search.total": "共 {count} 条结果",
    "sales.title": "销售订单",
    "sales.desc": "跟踪客户订单、交期、金额和发货状态。",
    "sales.add": "新建销售订单",
    "purchases.title": "采购订单",
    "purchases.desc": "管理供应商下单、到货日期、采购金额和入库状态。",
    "purchases.add": "新建采购订单",
    "inventory.title": "库存物料",
    "inventory.desc": "查看原材料、包材、成品库存和安全库存预警。",
    "inventory.add": "新增物料",
    "production.title": "生产工单",
    "production.desc": "安排生产线、计划数量、完工数量和工单状态。",
    "production.add": "新建工单",
    "dailyReports.title": "生产部每日生产报表",
    "dailyReports.desc": "记录每天各产线的计划、产出、不良、停机和操作人员。",
    "dailyReports.add": "新增生产日报",
    "dailyReports.addPartNumber": "增加零件编号",
    "dailyReports.dateQuery": "按日期查询",
    "dailyReports.allDates": "全部日期",
    "dailyReports.clearDate": "清除日期",
    "dailyReports.groupSummary": "{count} 条 / 计划 {plan} / 产出 {output} / 达成率 {rate}%",
    "quality.title": "质量检验",
    "quality.desc": "记录来料、过程和成品检验结果。",
    "quality.add": "新增检验",
    "th.orderNo": "订单号",
    "th.customer": "客户",
    "th.product": "产品",
    "th.qty": "数量",
    "th.amount": "金额",
    "th.status": "状态",
    "th.due": "交期",
    "th.action": "操作",
    "th.purchaseNo": "采购单号",
    "th.supplier": "供应商",
    "th.material": "物料",
    "th.arrival": "到货日",
    "th.materialNo": "物料号",
    "th.name": "名称",
    "th.category": "类别",
    "th.stock": "库存",
    "th.unit": "单位",
    "th.safety": "安全库存",
    "th.warehouse": "仓库",
    "th.workOrderNo": "工单号",
    "th.plan": "计划",
    "th.done": "已完成",
    "th.line": "产线",
    "th.progress": "进度",
    "th.reportNo": "零件编号",
    "th.date": "日期",
    "th.shift": "班次",
    "th.output": "产出",
    "th.defects": "不良数",
    "th.downtime": "停机分钟",
    "th.leader": "操作人员",
    "th.note": "备注",
    "th.rate": "达成率",
    "th.qcNo": "检验号",
    "th.item": "对象",
    "th.type": "类型",
    "th.result": "结果",
    "th.bad": "不良数",
    "th.inspector": "检验员",
    "modal.salesNew": "新建销售订单",
    "modal.salesEdit": "编辑销售订单",
    "modal.purchaseNew": "新建采购订单",
    "modal.purchaseEdit": "编辑采购订单",
    "modal.materialNew": "新增物料",
    "modal.materialEdit": "编辑物料",
    "modal.productionNew": "新建生产工单",
    "modal.productionEdit": "编辑生产工单",
    "modal.dailyReportNew": "新增生产日报",
    "modal.dailyReportEdit": "编辑生产日报",
    "modal.partNumberNew": "增加零件编号",
    "modal.qualityNew": "新增检验",
    "modal.qualityEdit": "编辑检验记录",
    "v.系统管理员": "系统管理员",
    "v.生产主管": "生产主管",
    "v.仓库管理员": "仓库管理员",
    "v.采购专员": "采购专员",
    "v.销售专员": "销售专员",
    "v.生产中": "生产中",
    "v.待发货": "待发货",
    "v.已完成": "已完成",
    "v.已下单": "已下单",
    "v.待入库": "待入库",
    "v.已完工": "已完工",
    "v.暂停": "暂停",
    "v.白班": "白班",
    "v.夜班": "夜班",
    "v.中班": "中班",
    "v.合格": "合格",
    "v.返工": "返工",
    "v.不合格": "不合格",
    "v.低库存": "低库存",
    "v.正常": "正常",
    "v.原材料": "原材料",
    "v.电子件": "电子件",
    "v.包材": "包材",
    "v.半成品": "半成品",
    "v.成品": "成品",
    "v.来料检验": "来料检验",
    "v.过程检验": "过程检验",
    "v.成品检验": "成品检验"
  },
  th: {
    "app.title": "ระบบ ERP โรงงาน",
    "app.subtitle": "รวมงานขาย จัดซื้อ คลังสินค้า ผลิต และตรวจคุณภาพไว้ในหน้าทำงานเดียว เริ่มใช้งานได้ก่อน แล้วค่อยปรับตาม流程จริงของโรงงาน",
    "app.brand": "ระบบจัดการโรงงาน",
    "login.title": "เข้าสู่ระบบ",
    "login.hint": "เวอร์ชันทดลองในเครื่อง ไม่เชื่อมต่อเซิร์ฟเวอร์ ข้อมูลจะเก็บในเบราว์เซอร์นี้",
    "login.username": "ชื่อผู้ใช้",
    "login.role": "บทบาท",
    "login.enter": "เข้าสู่ระบบ",
    "login.demo": "กรอกบัญชีใดก็ได้ หากต้องการระบบหลายผู้ใช้ภายหลัง สามารถต่อฐานข้อมูล สิทธิ์ และเซิร์ฟเวอร์ได้",
    "nav.dashboard": "ภาพรวม",
    "nav.sales": "คำสั่งขาย",
    "nav.purchases": "คำสั่งซื้อ",
    "nav.inventory": "คลังสินค้า",
    "nav.production": "ใบสั่งผลิต",
    "nav.dailyReports": "รายงานผลิตประจำวัน",
    "nav.quality": "ตรวจคุณภาพ",
    "search.placeholder": "ค้นหาออร์เดอร์ วัตถุดิบ ลูกค้า หรือซัพพลายเออร์",
    "action.logout": "ออกจากระบบ",
    "action.open": "เปิด",
    "action.edit": "แก้ไข",
    "action.delete": "ลบ",
    "action.close": "ปิด",
    "action.cancel": "ยกเลิก",
    "action.save": "บันทึก",
    "action.exportData": "ส่งออกข้อมูล",
    "action.exportDailyReports": "ส่งออก CSV รายงาน",
    "action.importData": "นำเข้าข้อมูล",
    "toast.deleted": "ลบข้อมูลแล้ว",
    "toast.saved": "บันทึกสำเร็จ",
    "toast.exported": "ส่งออกข้อมูลแล้ว",
    "toast.dailyReportsExported": "ส่งออกรายงานผลิตแล้ว",
    "toast.imported": "นำเข้าข้อมูลแล้ว",
    "warning.importFailed": "นำเข้าไม่สำเร็จ กรุณาเลือกไฟล์สำรอง ERP ที่ถูกต้อง",
    "warning.noDailyReports": "ไม่มีรายงานผลิตให้ส่งออก",
    "toast.partNumberSaved": "บันทึกรหัสชิ้นส่วนแล้ว",
    "toast.partNumberCalled": "เรียกรหัสชิ้นส่วนจาก ERP แล้ว",
    "warning.partNumberDuplicate": "Part NO 重复啦",
    "partNumber.erpSelect": "เรียกรหัสชิ้นส่วนจาก ERP",
    "partNumber.choose": "เลือกรหัสชิ้นส่วน",
    "partNumber.manualInput": "เพิ่มรหัสชิ้นส่วนเอง",
    "dashboard.title": "ภาพรวมธุรกิจ",
    "dashboard.desc": "วันนี้คือ {date} หน้านี้สรุปงานสำคัญที่โรงงานควรติดตาม",
    "dashboard.newSales": "สร้างคำสั่งขาย",
    "dashboard.productionProgress": "ความคืบหน้าการผลิต",
    "dashboard.viewWorkOrders": "ดูใบสั่งผลิต",
    "dashboard.todos": "งานที่ต้องจัดการ",
    "todo.lowStock": "สินค้าคงคลังต่ำ",
    "todo.noLowStock": "ยังไม่มีรายการคงคลังต่ำ",
    "todo.pendingShipment": "คำสั่งขายรอส่ง",
    "todo.pendingReceipt": "คำสั่งซื้อรอรับเข้า",
    "todo.shipmentDesc": "{count} รายการต้องจัดส่ง",
    "todo.receiptDesc": "{count} รายการรอรับสินค้า",
    "metric.salesAmount": "ยอดขาย",
    "metric.purchaseAmount": "ยอดจัดซื้อ",
    "metric.lowStock": "เตือนคงคลังต่ำ",
    "metric.activeProduction": "ใบสั่งผลิตที่กำลังทำ",
    "unit.items": "รายการ",
    "unit.orders": "รายการ",
    "module.dataList": "รายการข้อมูล",
    "module.rows": "แถว",
    "module.empty": "ไม่พบข้อมูลที่ตรงกัน",
    "search.title": "ผลการค้นหา",
    "search.desc": "แสดงข้อมูลทั้งหมดที่ตรงกับ “{query}” ในทุกโมดูล",
    "search.total": "ทั้งหมด {count} รายการ",
    "sales.title": "คำสั่งขาย",
    "sales.desc": "ติดตามคำสั่งลูกค้า กำหนดส่ง มูลค่า และสถานะจัดส่ง",
    "sales.add": "สร้างคำสั่งขาย",
    "purchases.title": "คำสั่งซื้อ",
    "purchases.desc": "จัดการการสั่งซื้อกับซัพพลายเออร์ วันที่รับของ มูลค่า และสถานะรับเข้า",
    "purchases.add": "สร้างคำสั่งซื้อ",
    "inventory.title": "คลังสินค้า",
    "inventory.desc": "ดูวัตถุดิบ วัสดุบรรจุภัณฑ์ สินค้าสำเร็จรูป และแจ้งเตือนสต็อกขั้นต่ำ",
    "inventory.add": "เพิ่มวัสดุ",
    "production.title": "ใบสั่งผลิต",
    "production.desc": "จัดการสายการผลิต จำนวนแผน จำนวนเสร็จ และสถานะงาน",
    "production.add": "สร้างใบสั่งผลิต",
    "dailyReports.title": "รายงานผลิตประจำวัน",
    "dailyReports.desc": "บันทึกแผน ผลผลิต ของเสีย เวลาหยุดเครื่อง และผู้ปฏิบัติงานของแต่ละไลน์",
    "dailyReports.add": "เพิ่มรายงานผลิต",
    "dailyReports.addPartNumber": "เพิ่มรหัสชิ้นส่วน",
    "dailyReports.dateQuery": "ค้นหาตามวันที่",
    "dailyReports.allDates": "ทุกวันที่",
    "dailyReports.clearDate": "ล้างวันที่",
    "dailyReports.groupSummary": "{count} รายการ / แผน {plan} / ผลผลิต {output} / สำเร็จ {rate}%",
    "quality.title": "ตรวจคุณภาพ",
    "quality.desc": "บันทึกผลตรวจรับเข้า ระหว่างผลิต และสินค้าสำเร็จรูป",
    "quality.add": "เพิ่มผลตรวจ",
    "th.orderNo": "เลขที่คำสั่ง",
    "th.customer": "ลูกค้า",
    "th.product": "สินค้า",
    "th.qty": "จำนวน",
    "th.amount": "มูลค่า",
    "th.status": "สถานะ",
    "th.due": "กำหนดส่ง",
    "th.action": "การทำงาน",
    "th.purchaseNo": "เลขที่สั่งซื้อ",
    "th.supplier": "ซัพพลายเออร์",
    "th.material": "วัสดุ",
    "th.arrival": "วันรับของ",
    "th.materialNo": "รหัสวัสดุ",
    "th.name": "ชื่อ",
    "th.category": "หมวดหมู่",
    "th.stock": "คงเหลือ",
    "th.unit": "หน่วย",
    "th.safety": "สต็อกขั้นต่ำ",
    "th.warehouse": "คลัง",
    "th.workOrderNo": "เลขที่ผลิต",
    "th.plan": "แผน",
    "th.done": "เสร็จแล้ว",
    "th.line": "ไลน์ผลิต",
    "th.progress": "ความคืบหน้า",
    "th.reportNo": "รหัสชิ้นส่วน",
    "th.date": "วันที่",
    "th.shift": "กะ",
    "th.output": "ผลผลิต",
    "th.defects": "ของเสีย",
    "th.downtime": "หยุดเครื่อง (นาที)",
    "th.leader": "ผู้ปฏิบัติงาน",
    "th.note": "หมายเหตุ",
    "th.rate": "อัตราสำเร็จ",
    "th.qcNo": "เลขที่ตรวจ",
    "th.item": "รายการ",
    "th.type": "ประเภท",
    "th.result": "ผลตรวจ",
    "th.bad": "เสีย",
    "th.inspector": "ผู้ตรวจ",
    "modal.salesNew": "สร้างคำสั่งขาย",
    "modal.salesEdit": "แก้ไขคำสั่งขาย",
    "modal.purchaseNew": "สร้างคำสั่งซื้อ",
    "modal.purchaseEdit": "แก้ไขคำสั่งซื้อ",
    "modal.materialNew": "เพิ่มวัสดุ",
    "modal.materialEdit": "แก้ไขวัสดุ",
    "modal.productionNew": "สร้างใบสั่งผลิต",
    "modal.productionEdit": "แก้ไขใบสั่งผลิต",
    "modal.dailyReportNew": "เพิ่มรายงานผลิต",
    "modal.dailyReportEdit": "แก้ไขรายงานผลิต",
    "modal.partNumberNew": "เพิ่มรหัสชิ้นส่วน",
    "modal.qualityNew": "เพิ่มผลตรวจ",
    "modal.qualityEdit": "แก้ไขผลตรวจ",
    "v.系统管理员": "ผู้ดูแลระบบ",
    "v.生产主管": "หัวหน้าผลิต",
    "v.仓库管理员": "ผู้ดูแลคลัง",
    "v.采购专员": "เจ้าหน้าที่จัดซื้อ",
    "v.销售专员": "เจ้าหน้าที่ขาย",
    "v.生产中": "กำลังผลิต",
    "v.待发货": "รอส่ง",
    "v.已完成": "เสร็จสิ้น",
    "v.已下单": "สั่งแล้ว",
    "v.待入库": "รอรับเข้า",
    "v.已完工": "ผลิตเสร็จ",
    "v.暂停": "หยุดชั่วคราว",
    "v.白班": "กะกลางวัน",
    "v.夜班": "กะกลางคืน",
    "v.中班": "กะบ่าย",
    "v.合格": "ผ่าน",
    "v.返工": "แก้ไขงาน",
    "v.不合格": "ไม่ผ่าน",
    "v.低库存": "คงคลังต่ำ",
    "v.正常": "ปกติ",
    "v.原材料": "วัตถุดิบ",
    "v.电子件": "ชิ้นส่วนอิเล็กทรอนิกส์",
    "v.包材": "วัสดุบรรจุภัณฑ์",
    "v.半成品": "กึ่งสำเร็จรูป",
    "v.成品": "สินค้าสำเร็จรูป",
    "v.来料检验": "ตรวจรับเข้า",
    "v.过程检验": "ตรวจระหว่างผลิต",
    "v.成品检验": "ตรวจสินค้าสำเร็จรูป"
  },
  en: {
    "app.title": "Factory ERP Local System",
    "app.subtitle": "Put sales, purchasing, inventory, production, and quality control into one workspace. Start simple, then adapt it to the real factory workflow.",
    "app.brand": "Factory Management",
    "login.title": "Sign In",
    "login.hint": "This local demo does not connect to a server. Data is saved in this browser.",
    "login.username": "User name",
    "login.role": "Role",
    "login.enter": "Enter System",
    "login.demo": "You can use any account name. Later, this can be upgraded with a database, permissions, and server deployment.",
    "nav.dashboard": "Dashboard",
    "nav.sales": "Sales Orders",
    "nav.purchases": "Purchase Orders",
    "nav.inventory": "Inventory",
    "nav.production": "Production Orders",
    "nav.dailyReports": "Daily Production Report",
    "nav.quality": "Quality Control",
    "search.placeholder": "Search orders, materials, customers, suppliers",
    "action.logout": "Log Out",
    "action.open": "Open",
    "action.edit": "Edit",
    "action.delete": "Delete",
    "action.close": "Close",
    "action.cancel": "Cancel",
    "action.save": "Save",
    "action.exportData": "Export Data",
    "action.exportDailyReports": "Export Report CSV",
    "action.importData": "Import Data",
    "toast.deleted": "Record deleted",
    "toast.saved": "Saved",
    "toast.exported": "Data exported",
    "toast.dailyReportsExported": "Daily reports exported",
    "toast.imported": "Data imported",
    "warning.importFailed": "Import failed. Please choose a valid ERP backup file.",
    "warning.noDailyReports": "No daily reports to export",
    "toast.partNumberSaved": "Part number saved",
    "toast.partNumberCalled": "ERP part number selected",
    "warning.partNumberDuplicate": "Part NO 重复啦",
    "partNumber.erpSelect": "Use ERP Part No.",
    "partNumber.choose": "Select a part number",
    "partNumber.manualInput": "Add Part No. manually",
    "dashboard.title": "Business Dashboard",
    "dashboard.desc": "Today is {date}. This page summarizes the factory work that needs attention.",
    "dashboard.newSales": "New Sales Order",
    "dashboard.productionProgress": "Production Progress",
    "dashboard.viewWorkOrders": "View Orders",
    "dashboard.todos": "Pending Tasks",
    "todo.lowStock": "Low-stock materials",
    "todo.noLowStock": "No low-stock warnings",
    "todo.pendingShipment": "Sales orders pending shipment",
    "todo.pendingReceipt": "Purchase orders pending receipt",
    "todo.shipmentDesc": "{count} orders need shipment",
    "todo.receiptDesc": "{count} purchase orders await receipt",
    "metric.salesAmount": "Sales Amount",
    "metric.purchaseAmount": "Purchase Amount",
    "metric.lowStock": "Low-stock Warnings",
    "metric.activeProduction": "Active Production Orders",
    "unit.items": "items",
    "unit.orders": "orders",
    "module.dataList": "Data List",
    "module.rows": "rows",
    "module.empty": "No matching records",
    "search.title": "Search Results",
    "search.desc": "Showing all records matching “{query}” across every module.",
    "search.total": "{count} results",
    "sales.title": "Sales Orders",
    "sales.desc": "Track customer orders, due dates, amounts, and shipment status.",
    "sales.add": "New Sales Order",
    "purchases.title": "Purchase Orders",
    "purchases.desc": "Manage supplier orders, arrival dates, purchase amounts, and receipt status.",
    "purchases.add": "New Purchase Order",
    "inventory.title": "Inventory",
    "inventory.desc": "View raw materials, packaging, finished goods, and safety-stock warnings.",
    "inventory.add": "Add Material",
    "production.title": "Production Orders",
    "production.desc": "Schedule production lines, planned quantity, completed quantity, and order status.",
    "production.add": "New Production Order",
    "dailyReports.title": "Daily Production Report",
    "dailyReports.desc": "Record each line's daily plan, output, defects, downtime, and operator.",
    "dailyReports.add": "Add Daily Report",
    "dailyReports.addPartNumber": "Add Part No.",
    "dailyReports.dateQuery": "Query by Date",
    "dailyReports.allDates": "All Dates",
    "dailyReports.clearDate": "Clear Date",
    "dailyReports.groupSummary": "{count} rows / Plan {plan} / Output {output} / Rate {rate}%",
    "quality.title": "Quality Control",
    "quality.desc": "Record incoming, in-process, and finished-goods inspection results.",
    "quality.add": "Add Inspection",
    "th.orderNo": "Order No.",
    "th.customer": "Customer",
    "th.product": "Product",
    "th.qty": "Qty",
    "th.amount": "Amount",
    "th.status": "Status",
    "th.due": "Due Date",
    "th.action": "Actions",
    "th.purchaseNo": "Purchase No.",
    "th.supplier": "Supplier",
    "th.material": "Material",
    "th.arrival": "Arrival Date",
    "th.materialNo": "Material No.",
    "th.name": "Name",
    "th.category": "Category",
    "th.stock": "Stock",
    "th.unit": "Unit",
    "th.safety": "Safety Stock",
    "th.warehouse": "Warehouse",
    "th.workOrderNo": "Work Order No.",
    "th.plan": "Plan",
    "th.done": "Completed",
    "th.line": "Line",
    "th.progress": "Progress",
    "th.reportNo": "Part No.",
    "th.date": "Date",
    "th.shift": "Shift",
    "th.output": "Output",
    "th.defects": "Defects",
    "th.downtime": "Downtime Min.",
    "th.leader": "Operator",
    "th.note": "Note",
    "th.rate": "Achievement",
    "th.qcNo": "Inspection No.",
    "th.item": "Item",
    "th.type": "Type",
    "th.result": "Result",
    "th.bad": "Defects",
    "th.inspector": "Inspector",
    "modal.salesNew": "New Sales Order",
    "modal.salesEdit": "Edit Sales Order",
    "modal.purchaseNew": "New Purchase Order",
    "modal.purchaseEdit": "Edit Purchase Order",
    "modal.materialNew": "Add Material",
    "modal.materialEdit": "Edit Material",
    "modal.productionNew": "New Production Order",
    "modal.productionEdit": "Edit Production Order",
    "modal.dailyReportNew": "Add Daily Production Report",
    "modal.dailyReportEdit": "Edit Daily Production Report",
    "modal.partNumberNew": "Add Part No.",
    "modal.qualityNew": "Add Inspection",
    "modal.qualityEdit": "Edit Inspection",
    "v.系统管理员": "System Admin",
    "v.生产主管": "Production Manager",
    "v.仓库管理员": "Warehouse Admin",
    "v.采购专员": "Purchasing",
    "v.销售专员": "Sales",
    "v.生产中": "In Production",
    "v.待发货": "Pending Shipment",
    "v.已完成": "Completed",
    "v.已下单": "Ordered",
    "v.待入库": "Pending Receipt",
    "v.已完工": "Finished",
    "v.暂停": "Paused",
    "v.白班": "Day Shift",
    "v.夜班": "Night Shift",
    "v.中班": "Swing Shift",
    "v.合格": "Passed",
    "v.返工": "Rework",
    "v.不合格": "Failed",
    "v.低库存": "Low Stock",
    "v.正常": "Normal",
    "v.原材料": "Raw Material",
    "v.电子件": "Electronic Part",
    "v.包材": "Packaging",
    "v.半成品": "Semi-finished",
    "v.成品": "Finished Goods",
    "v.来料检验": "Incoming Inspection",
    "v.过程检验": "In-process Inspection",
    "v.成品检验": "Finished-goods Inspection"
  }
};

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(initialState);
  try {
    return normalizeState(JSON.parse(saved));
  } catch {
    return structuredClone(initialState);
  }
}

function normalizeState(rawState) {
  const nextState = { ...structuredClone(initialState), ...(rawState || {}) };
  nextState.data = { ...structuredClone(initialState.data), ...(nextState.data || {}) };
  nextState.data.partNumbers = Array.isArray(nextState.data.partNumbers) ? nextState.data.partNumbers : [];
  const materialByName = new Map(nextState.data.materials.map((item) => [item.name, item.id]));
  nextState.data.dailyReports = nextState.data.dailyReports.map((item) => ({
    ...item,
    materialNo: item.materialNo || materialByName.get(item.product) || item.id
  }));
  return nextState;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: state.user, lang: state.lang, dailyReportDate: state.dailyReportDate, data: state.data }));
}

function exportData() {
  const payload = {
    app: "factory-erp-local",
    version: 1,
    exportedAt: new Date().toISOString(),
    state: { user: state.user, lang: state.lang, data: state.data }
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `factory-erp-backup-${today()}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setToast(t("toast.exported"));
}

function exportDailyReportsCsv() {
  const reports = dailyReportsForView();
  if (!reports.length) {
    setToast(t("warning.noDailyReports"), "robot");
    return;
  }

  const headers = ["th.reportNo", "th.date", "th.shift", "th.line", "th.plan", "th.output", "th.defects", "th.downtime", "th.leader", "th.rate", "th.note"].map(t);
  const rows = reports.map((item) => [
    item.materialNo || item.id,
    item.date,
    tv(item.shift),
    item.line,
    item.plan,
    item.output,
    item.defects,
    item.downtime,
    item.leader,
    `${dailyReportRate(item)}%`,
    item.note || ""
  ]);
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const suffix = state.dailyReportDate || "all";
  link.href = url;
  link.download = `daily-production-report-${suffix}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setToast(t("toast.dailyReportsExported"));
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function importData(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      const importedState = parsed.state || parsed;
      if (!importedState.data) throw new Error("Missing ERP data");
      state = normalizeState(importedState);
      saveState();
      setToast(t("toast.imported"));
      render();
    } catch {
      setToast(t("warning.importFailed"), "robot");
    }
  };
  reader.readAsText(file);
}

function currency(value) {
  const locale = { zh: "zh-CN", th: "th-TH", en: "en-US" }[state.lang] || "zh-CN";
  return new Intl.NumberFormat(locale, { style: "currency", currency: "CNY", maximumFractionDigits: 0 }).format(value);
}

function t(key, vars = {}) {
  const template = I18N[state.lang]?.[key] || I18N.zh[key] || key;
  return Object.entries(vars).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, value), template);
}

function tv(value) {
  return I18N[state.lang]?.[`v.${value}`] || I18N.zh[`v.${value}`] || value;
}

function setLang(lang) {
  state.lang = lang;
  saveState();
  render();
}

function renderLangSwitch() {
  return `
    <div class="lang-switch" aria-label="Language">
      ${LANGUAGES.map(([id, label]) => `<button class="${state.lang === id ? "active" : ""}" onclick="setLang('${id}')" type="button">${label}</button>`).join("")}
    </div>
  `;
}

function bomPartNumbers(current = "") {
  const imported = Array.isArray(window.BOM_PART_NUMBERS) ? window.BOM_PART_NUMBERS : [];
  const custom = Array.isArray(state.data.partNumbers) ? state.data.partNumbers : [];
  const defaults = state.data.dailyReports.map((item) => item.materialNo || item.id).filter(Boolean);
  const values = [current, ...defaults, ...custom, ...imported].filter(Boolean);
  return [...new Set(values)].sort((a, b) => String(a).localeCompare(String(b), "en", { numeric: true }));
}

function statusClass(status) {
  if (["已完成", "已完工", "合格"].includes(status)) return "ok";
  if (["生产中", "已下单", "待入库"].includes(status)) return "info";
  if (["待发货", "返工"].includes(status)) return "warn";
  return "danger";
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function setToast(message, type = "info") {
  state.toast = { message, type };
  render();
  window.setTimeout(() => {
    state.toast = null;
    render();
  }, type === "robot" ? 2600 : 1800);
}

function login(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  state.user = {
    name: form.get("name") || "管理员",
    role: form.get("role") || "系统管理员"
  };
  saveState();
  render();
}

function logout() {
  state.user = null;
  state.activeModule = "dashboard";
  saveState();
  render();
}

function setModule(module) {
  state.activeModule = module;
  state.search = "";
  state.modal = null;
  render();
}

function setSearch(value) {
  state.search = value;
  const content = document.querySelector(".content");
  if (content) content.innerHTML = renderPage();
}

function setDailyReportDate(value) {
  state.dailyReportDate = value;
  saveState();
  const content = document.querySelector(".content");
  if (content) content.innerHTML = renderPage();
}

function dailyReportsForView() {
  const dateFilter = state.dailyReportDate || "";
  return filtered(state.data.dailyReports)
    .filter((item) => !dateFilter || item.date === dateFilter)
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || String(b.id || "").localeCompare(String(a.id || "")));
}

function dailyReportRate(item) {
  return Number(item.plan) ? Math.round((Number(item.output) / Number(item.plan)) * 100) : 0;
}

function openModal(type, item = null) {
  state.modal = { type, item };
  render();
}

function closeModal() {
  state.modal = null;
  render();
}

function removeItem(collection, id) {
  state.data[collection] = state.data[collection].filter((item) => item.id !== id);
  saveState();
  setToast(t("toast.deleted"));
}

function upsert(collection, item) {
  const list = state.data[collection];
  const index = list.findIndex((row) => row.id === item.id);
  if (index >= 0) list[index] = item;
  else list.unshift(item);
  saveState();
  closeModal();
  setToast(t("toast.saved"));
}

function addPartNumber(value, existingValue = "") {
  const manualPartNumber = String(value || "").trim();
  const existingPartNumber = String(existingValue || "").trim();
  if (existingPartNumber && !manualPartNumber) {
    const alreadyPinned = (state.data.partNumbers || []).some((item) => item.toLowerCase() === existingPartNumber.toLowerCase());
    if (!alreadyPinned) {
      state.data.partNumbers = [...(state.data.partNumbers || []), existingPartNumber];
      saveState();
    }
    closeModal();
    setToast(t("toast.partNumberCalled"));
    return;
  }
  if (!manualPartNumber) return;
  const exists = bomPartNumbers().some((item) => item.toLowerCase() === manualPartNumber.toLowerCase());
  if (exists) {
    setToast(t("warning.partNumberDuplicate"), "robot");
    return;
  }
  state.data.partNumbers = [...(state.data.partNumbers || []), manualPartNumber];
  saveState();
  closeModal();
  setToast(t("toast.partNumberSaved"));
}

function updateSearchableOptions(input) {
  const wrapper = input.closest(".searchable-field");
  if (!wrapper) return;
  const hiddenInput = wrapper.querySelector('input[type="hidden"]');
  const list = wrapper.querySelector(".searchable-list");
  const query = input.value.trim().toLowerCase();
  const options = JSON.parse(wrapper.dataset.options || "[]");
  if (hiddenInput && hiddenInput.value !== input.value) hiddenInput.value = "";
  const matches = options
    .filter((option) => !query || String(option).toLowerCase().includes(query))
    .slice(0, 30);

  list.innerHTML = matches.length
    ? matches.map((option, index) => `<button type="button" class="${index === 0 ? "active" : ""}" data-value="${escapeHtml(String(option))}" onmousedown="selectSearchableOption(this)">${escapeHtml(String(option))}</button>`).join("")
    : `<div class="searchable-empty">${t("module.empty")}</div>`;
}

function selectSearchableOption(button) {
  const wrapper = button.closest(".searchable-field");
  if (!wrapper) return;
  const value = button.dataset.value || "";
  wrapper.querySelector('input[type="hidden"]').value = value;
  wrapper.querySelector(".searchable-input").value = value;
  wrapper.querySelector(".searchable-list").innerHTML = "";
}

function handleSearchableKey(event) {
  const wrapper = event.currentTarget.closest(".searchable-field");
  const active = wrapper?.querySelector(".searchable-list button.active");
  if (event.key === "Enter" && active) {
    event.preventDefault();
    active.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
  }
  if (event.key === "Escape" && wrapper) {
    wrapper.querySelector(".searchable-list").innerHTML = "";
  }
}

function filtered(list) {
  const query = state.search.trim().toLowerCase();
  if (!query) return list;
  return list.filter((item) => {
    const searchable = Object.values(item)
      .flatMap((value) => [value, tv(value)])
      .join(" ")
      .toLowerCase();
    return searchable.includes(query);
  });
}

function renderLogin() {
  return `
    <main class="login-page">
      <section class="login-hero">
        <h1>${t("app.title")}</h1>
        <p>${t("app.subtitle")}</p>
      </section>
      <section class="login-panel">
        <form class="login-box" onsubmit="login(event)">
          ${renderLangSwitch()}
          <h2>${t("login.title")}</h2>
          <p class="hint">${t("login.hint")}</p>
          <div class="form-row">
            <label>${t("login.username")}</label>
            <input name="name" value="管理员" autocomplete="username" />
          </div>
          <div class="form-row">
            <label>${t("login.role")}</label>
            <select name="role">
              ${["系统管理员", "生产主管", "仓库管理员", "采购专员", "销售专员"].map((role) => `<option value="${role}">${tv(role)}</option>`).join("")}
            </select>
          </div>
          <button class="primary-btn" type="submit">${t("login.enter")}</button>
          <div class="demo-card">
            ${t("login.demo")}
          </div>
        </form>
      </section>
    </main>
  `;
}

const modules = [
  ["dashboard", "nav.dashboard"],
  ["sales", "nav.sales"],
  ["purchases", "nav.purchases"],
  ["inventory", "nav.inventory"],
  ["production", "nav.production"],
  ["dailyReports", "nav.dailyReports"],
  ["quality", "nav.quality"]
];

function metricData() {
  const salesAmount = state.data.sales.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const purchaseAmount = state.data.purchases.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const lowStock = state.data.materials.filter((item) => Number(item.stock) < Number(item.safety)).length;
  const activeProduction = state.data.production.filter((item) => item.status !== "已完工").length;
  return [
    [t("metric.salesAmount"), currency(salesAmount)],
    [t("metric.purchaseAmount"), currency(purchaseAmount)],
    [t("metric.lowStock"), `${lowStock} ${t("unit.items")}`],
    [t("metric.activeProduction"), `${activeProduction} ${t("unit.orders")}`]
  ];
}

function renderShell() {
  return `
    <div class="layout">
      <aside class="sidebar">
        <div class="brand-block">
          <div class="brand-mark">ERP</div>
          <h1>${t("app.brand")}</h1>
          <p>Local Edition</p>
        </div>
        <nav class="nav">
          ${modules.map(([id, label]) => `<button class="${state.activeModule === id ? "active" : ""}" onclick="setModule('${id}')">${navIcon(id)} ${t(label)}</button>`).join("")}
        </nav>
      </aside>
      <main class="main">
        <header class="topbar">
          <input class="search" placeholder="${t("search.placeholder")}" value="${escapeHtml(state.search)}" oninput="setSearch(this.value)" />
          <div class="user-area">
            ${renderLangSwitch()}
            <button class="ghost-btn" onclick="exportData()">${t("action.exportData")}</button>
            <label class="ghost-btn import-btn">
              ${t("action.importData")}
              <input type="file" accept="application/json,.json" onchange="importData(event)" />
            </label>
            <span>${escapeHtml(state.user.name)} · ${escapeHtml(tv(state.user.role))}</span>
            <button class="ghost-btn" onclick="logout()">${t("action.logout")}</button>
          </div>
        </header>
        <section class="content">${renderPage()}</section>
      </main>
    </div>
    ${state.modal ? renderModal() : ""}
    ${state.toast ? renderToast() : ""}
  `;
}

function renderToast() {
  if (state.toast.type === "robot") {
    return `
      <div class="robot-toast" role="status" aria-live="polite">
        <div class="robot">
          <div class="robot-eyes"><i></i><i></i></div>
          <div class="robot-neck"></div>
          <div class="robot-body"><span></span></div>
          <div class="robot-tread"></div>
        </div>
        <div class="robot-bubble">${escapeHtml(state.toast.message)}</div>
      </div>
    `;
  }
  return `<div class="toast">${escapeHtml(state.toast.message)}</div>`;
}

function navIcon(id) {
  return {
    dashboard: "▣",
    sales: "↗",
    purchases: "↙",
    inventory: "▤",
    production: "⚙",
    dailyReports: "☷",
    quality: "✓"
  }[id];
}

function renderPage() {
  if (state.search.trim()) return renderSearchResults();
  if (state.activeModule === "dashboard") return renderDashboard();
  if (state.activeModule === "sales") return renderSales();
  if (state.activeModule === "purchases") return renderPurchases();
  if (state.activeModule === "inventory") return renderInventory();
  if (state.activeModule === "production") return renderProduction();
  if (state.activeModule === "dailyReports") return renderDailyReports();
  return renderQuality();
}

function moduleSearchSections() {
  return [
    {
      title: t("sales.title"),
      headers: ["th.orderNo", "th.customer", "th.product", "th.qty", "th.amount", "th.status", "th.due", "th.action"].map(t),
      rows: filtered(state.data.sales).map((item) => [
        item.id,
        item.customer,
        item.product,
        item.qty,
        currency(item.amount),
        tag(item.status),
        item.due,
        actions("sales", item.id)
      ])
    },
    {
      title: t("purchases.title"),
      headers: ["th.purchaseNo", "th.supplier", "th.material", "th.qty", "th.amount", "th.status", "th.arrival", "th.action"].map(t),
      rows: filtered(state.data.purchases).map((item) => [
        item.id,
        item.supplier,
        item.material,
        item.qty,
        currency(item.amount),
        tag(item.status),
        item.due,
        actions("purchases", item.id)
      ])
    },
    {
      title: t("inventory.title"),
      headers: ["th.materialNo", "th.name", "th.category", "th.stock", "th.unit", "th.safety", "th.warehouse", "th.status", "th.action"].map(t),
      rows: filtered(state.data.materials).map((item) => [
        item.id,
        item.name,
        tv(item.category),
        item.stock,
        item.unit,
        item.safety,
        item.warehouse,
        Number(item.stock) < Number(item.safety) ? tag("低库存", "danger") : tag("正常", "ok"),
        actions("materials", item.id)
      ])
    },
    {
      title: t("production.title"),
      headers: ["th.workOrderNo", "th.product", "th.plan", "th.done", "th.line", "th.status", "th.due", "th.progress", "th.action"].map(t),
      rows: filtered(state.data.production).map((item) => {
        const percent = Math.min(100, Math.round((Number(item.done) / Number(item.plan)) * 100));
        return [
          item.id,
          item.product,
          item.plan,
          item.done,
          item.line,
          tag(item.status),
          item.due,
          `${percent}%`,
          actions("production", item.id)
        ];
      })
    },
    {
      title: t("dailyReports.title"),
      headers: ["th.reportNo", "th.date", "th.shift", "th.line", "th.plan", "th.output", "th.defects", "th.downtime", "th.leader", "th.rate", "th.action"].map(t),
      rows: filtered(state.data.dailyReports).map((item) => {
        const rate = Number(item.plan) ? Math.round((Number(item.output) / Number(item.plan)) * 100) : 0;
        return [
          item.materialNo || item.id,
          item.date,
          tv(item.shift),
          item.line,
          item.plan,
          item.output,
          item.defects,
          item.downtime,
          item.leader,
          `${rate}%`,
          actions("dailyReports", item.id)
        ];
      })
    },
    {
      title: t("quality.title"),
      headers: ["th.qcNo", "th.item", "th.type", "th.result", "th.bad", "th.inspector", "th.action"].map(t),
      rows: filtered(state.data.quality).map((item) => [
        item.id,
        item.item,
        tv(item.type),
        tag(item.result),
        item.bad,
        item.inspector,
        actions("quality", item.id)
      ])
    }
  ];
}

function renderSearchResults() {
  const sections = moduleSearchSections().filter((section) => section.rows.length);
  const total = sections.reduce((sum, section) => sum + section.rows.length, 0);
  return `
    <div class="page-head">
      <div>
        <h2>${t("search.title")}</h2>
        <p>${t("search.desc", { query: escapeHtml(state.search.trim()) })}</p>
      </div>
      <span class="tag info">${t("search.total", { count: total })}</span>
    </div>
    ${sections.length ? sections.map(renderSearchSection).join("") : `<section class="panel"><div class="empty">${t("module.empty")}</div></section>`}
  `;
}

function renderSearchSection(section) {
  return `
    <section class="panel search-section">
      <div class="panel-head">
        <h3>${section.title}</h3>
        <span class="tag info">${section.rows.length} ${t("module.rows")}</span>
      </div>
      <div class="table-wrap">${renderTable(section.headers, section.rows)}</div>
    </section>
  `;
}

function renderDashboard() {
  const lows = state.data.materials.filter((item) => Number(item.stock) < Number(item.safety));
  return `
    <div class="page-head">
      <div>
        <h2>${t("dashboard.title")}</h2>
        <p>${t("dashboard.desc", { date: today() })}</p>
      </div>
      <button class="primary-btn" onclick="openModal('sales')">${t("dashboard.newSales")}</button>
    </div>
    <div class="metrics">
      ${metricData().map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`).join("")}
    </div>
    <div class="grid">
      <section class="panel">
        <div class="panel-head"><h3>${t("dashboard.productionProgress")}</h3><button class="ghost-btn" onclick="setModule('production')">${t("dashboard.viewWorkOrders")}</button></div>
        <div class="panel-body chart">
          ${state.data.production.map((item) => {
            const percent = Math.min(100, Math.round((Number(item.done) / Number(item.plan)) * 100));
            return `<div class="bar-row"><span>${escapeHtml(item.id)}</span><div class="bar"><i style="width:${percent}%"></i></div><strong>${percent}%</strong></div>`;
          }).join("")}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h3>${t("dashboard.todos")}</h3></div>
        <div class="panel-body quick-list">
          ${quickItem(t("todo.lowStock"), lows.length ? lows.map((item) => item.name).join("、") : t("todo.noLowStock"), "inventory")}
          ${quickItem(t("todo.pendingShipment"), t("todo.shipmentDesc", { count: state.data.sales.filter((item) => item.status === "待发货").length }), "sales")}
          ${quickItem(t("todo.pendingReceipt"), t("todo.receiptDesc", { count: state.data.purchases.filter((item) => item.status === "待入库").length }), "purchases")}
        </div>
      </section>
    </div>
  `;
}

function quickItem(title, desc, module) {
  return `<div class="quick-item"><div><strong>${escapeHtml(title)}</strong><span>${escapeHtml(desc)}</span></div><button class="icon-btn" onclick="setModule('${module}')">${t("action.open")}</button></div>`;
}

function renderSales() {
  return renderModule({
    title: t("sales.title"),
    desc: t("sales.desc"),
    addLabel: t("sales.add"),
    modal: "sales",
    headers: ["th.orderNo", "th.customer", "th.product", "th.qty", "th.amount", "th.status", "th.due", "th.action"].map(t),
    rows: filtered(state.data.sales).map((item) => [
      item.id,
      item.customer,
      item.product,
      item.qty,
      currency(item.amount),
      tag(item.status),
      item.due,
      actions("sales", item.id)
    ])
  });
}

function renderPurchases() {
  return renderModule({
    title: t("purchases.title"),
    desc: t("purchases.desc"),
    addLabel: t("purchases.add"),
    modal: "purchases",
    headers: ["th.purchaseNo", "th.supplier", "th.material", "th.qty", "th.amount", "th.status", "th.arrival", "th.action"].map(t),
    rows: filtered(state.data.purchases).map((item) => [
      item.id,
      item.supplier,
      item.material,
      item.qty,
      currency(item.amount),
      tag(item.status),
      item.due,
      actions("purchases", item.id)
    ])
  });
}

function renderInventory() {
  return renderModule({
    title: t("inventory.title"),
    desc: t("inventory.desc"),
    addLabel: t("inventory.add"),
    modal: "materials",
    headers: ["th.materialNo", "th.name", "th.category", "th.stock", "th.unit", "th.safety", "th.warehouse", "th.status", "th.action"].map(t),
    rows: filtered(state.data.materials).map((item) => [
      item.id,
      item.name,
      tv(item.category),
      item.stock,
      item.unit,
      item.safety,
      item.warehouse,
      Number(item.stock) < Number(item.safety) ? tag("低库存", "danger") : tag("正常", "ok"),
      actions("materials", item.id)
    ])
  });
}

function renderProduction() {
  return renderModule({
    title: t("production.title"),
    desc: t("production.desc"),
    addLabel: t("production.add"),
    modal: "production",
    headers: ["th.workOrderNo", "th.product", "th.plan", "th.done", "th.line", "th.status", "th.due", "th.progress", "th.action"].map(t),
    rows: filtered(state.data.production).map((item) => {
      const percent = Math.min(100, Math.round((Number(item.done) / Number(item.plan)) * 100));
      return [
        item.id,
        item.product,
        item.plan,
        item.done,
        item.line,
        tag(item.status),
        item.due,
        `${percent}%`,
        actions("production", item.id)
      ];
    })
  });
}

function renderDailyReports() {
  const headers = ["th.reportNo", "th.shift", "th.line", "th.plan", "th.output", "th.defects", "th.downtime", "th.leader", "th.rate", "th.action"].map(t);
  const dateFilter = state.dailyReportDate || "";
  const reports = dailyReportsForView();
  const groups = reports.reduce((map, item) => {
    const date = item.date || t("dailyReports.allDates");
    if (!map.has(date)) map.set(date, []);
    map.get(date).push(item);
    return map;
  }, new Map());

  return `
    <div class="page-head">
      <div>
        <h2>${t("dailyReports.title")}</h2>
        <p>${t("dailyReports.desc")}</p>
      </div>
      <div class="page-actions">
        <button class="ghost-btn" onclick="openModal('partNumber')">${t("dailyReports.addPartNumber")}</button>
        <button class="ghost-btn" onclick="exportDailyReportsCsv()" ${reports.length ? "" : "disabled"}>${t("action.exportDailyReports")}</button>
        <button class="primary-btn" onclick="openModal('dailyReports')">${t("dailyReports.add")}</button>
      </div>
    </div>
    <section class="panel daily-filter-panel">
      <div class="daily-filter">
        <label>
          <span>${t("dailyReports.dateQuery")}</span>
          <input type="date" value="${escapeHtml(dateFilter)}" onchange="setDailyReportDate(this.value)" />
        </label>
        <button class="ghost-btn" onclick="setDailyReportDate('')" ${dateFilter ? "" : "disabled"}>${t("dailyReports.clearDate")}</button>
        <span class="tag info">${reports.length} ${t("module.rows")}</span>
      </div>
    </section>
    <div class="daily-groups">
      ${groups.size ? [...groups.entries()].map(([date, rows]) => renderDailyReportGroup(date, rows, headers)).join("") : `<section class="panel"><div class="empty">${t("module.empty")}</div></section>`}
    </div>
  `;
}

function renderDailyReportGroup(date, reports, headers) {
  const plan = reports.reduce((sum, item) => sum + Number(item.plan || 0), 0);
  const output = reports.reduce((sum, item) => sum + Number(item.output || 0), 0);
  const rate = plan ? Math.round((output / plan) * 100) : 0;
  const rows = reports.map((item) => {
    return [
      item.materialNo || item.id,
      tv(item.shift),
      item.line,
      item.plan,
      item.output,
      item.defects,
      item.downtime,
      item.leader,
      `${dailyReportRate(item)}%`,
      actions("dailyReports", item.id)
    ];
  });
  return `
    <section class="panel daily-group">
      <div class="panel-head daily-group-head">
        <h3>${escapeHtml(date)}</h3>
        <span class="tag info">${t("dailyReports.groupSummary", { count: reports.length, plan, output, rate })}</span>
      </div>
      <div class="table-wrap">${renderTable(headers, rows)}</div>
    </section>
  `;
}

function renderQuality() {
  return renderModule({
    title: t("quality.title"),
    desc: t("quality.desc"),
    addLabel: t("quality.add"),
    modal: "quality",
    headers: ["th.qcNo", "th.item", "th.type", "th.result", "th.bad", "th.inspector", "th.action"].map(t),
    rows: filtered(state.data.quality).map((item) => [
      item.id,
      item.item,
      tv(item.type),
      tag(item.result),
      item.bad,
      item.inspector,
      actions("quality", item.id)
    ])
  });
}

function renderModule({ title, desc, addLabel, modal, headers, rows, extraActions = "" }) {
  return `
    <div class="page-head">
      <div>
        <h2>${title}</h2>
        <p>${desc}</p>
      </div>
      <div class="page-actions">
        ${extraActions}
        <button class="primary-btn" onclick="openModal('${modal}')">${addLabel}</button>
      </div>
    </div>
    <section class="panel">
      <div class="panel-head">
        <h3>${t("module.dataList")}</h3>
        <span class="tag info">${rows.length} ${t("module.rows")}</span>
      </div>
      <div class="table-wrap">
        ${rows.length ? renderTable(headers, rows) : `<div class="empty">${t("module.empty")}</div>`}
      </div>
    </section>
  `;
}

function renderTable(headers, rows) {
  return `
    <table>
      <thead><tr>${headers.map((head) => `<th>${escapeHtml(head)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${renderCell(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>
  `;
}

function tag(text, forcedClass) {
  return htmlCell(`<span class="tag ${escapeHtml(forcedClass || statusClass(text))}">${escapeHtml(tv(text))}</span>`);
}

function actions(collection, id) {
  const editAction = escapeHtml(`editItem(${JSON.stringify(String(collection))}, ${JSON.stringify(String(id))})`);
  const deleteAction = escapeHtml(`removeItem(${JSON.stringify(String(collection))}, ${JSON.stringify(String(id))})`);
  return htmlCell(`
    <button class="icon-btn" onclick="${editAction}" title="${escapeHtml(t("action.edit"))}">${escapeHtml(t("action.edit"))}</button>
    <button class="danger-btn" onclick="${deleteAction}" title="${escapeHtml(t("action.delete"))}">${escapeHtml(t("action.delete"))}</button>
  `);
}

function htmlCell(value) {
  return { html: String(value) };
}

function renderCell(cell) {
  if (cell && typeof cell === "object" && Object.prototype.hasOwnProperty.call(cell, "html")) {
    return cell.html;
  }
  return escapeHtml(cell ?? "");
}

function editItem(collection, id) {
  const item = state.data[collection].find((row) => row.id === id);
  openModal(collection, item);
}

function renderModal() {
  const { type, item } = state.modal;
  const config = modalConfig(type, item);
  return `
    <div class="modal-backdrop" onclick="if(event.target === this) closeModal()">
      <form class="modal" onsubmit="submitModal(event, '${type}')">
        <div class="modal-head">
          <h3>${config.title}</h3>
          <button class="icon-btn" type="button" onclick="closeModal()">${t("action.close")}</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">${config.fields.map(fieldHtml).join("")}</div>
        </div>
        <div class="modal-actions">
          <button class="ghost-btn" type="button" onclick="closeModal()">${t("action.cancel")}</button>
          <button class="primary-btn" type="submit">${t("action.save")}</button>
        </div>
      </form>
    </div>
  `;
}

function modalConfig(type, item = {}) {
  item = item || {};
  const common = {
    partNumber: {
      title: t("modal.partNumberNew"),
      fields: [
        searchable("existingPartNumber", t("partNumber.erpSelect"), "", bomPartNumbers(), t("partNumber.choose")),
        field("partNumber", t("partNumber.manualInput"), "", "text", false)
      ]
    },
    sales: {
      title: item.id ? t("modal.salesEdit") : t("modal.salesNew"),
      fields: [
        field("id", t("th.orderNo"), item.id || nextId("SO")),
        field("customer", t("th.customer"), item.customer || ""),
        field("product", t("th.product"), item.product || ""),
        field("qty", t("th.qty"), item.qty || 1, "number"),
        field("amount", t("th.amount"), item.amount || 0, "number"),
        select("status", t("th.status"), item.status || "生产中", ["生产中", "待发货", "已完成"]),
        field("due", t("th.due"), item.due || today(), "date")
      ]
    },
    purchases: {
      title: item.id ? t("modal.purchaseEdit") : t("modal.purchaseNew"),
      fields: [
        field("id", t("th.purchaseNo"), item.id || nextId("PO")),
        field("supplier", t("th.supplier"), item.supplier || ""),
        field("material", t("th.material"), item.material || ""),
        field("qty", t("th.qty"), item.qty || 1, "number"),
        field("amount", t("th.amount"), item.amount || 0, "number"),
        select("status", t("th.status"), item.status || "已下单", ["已下单", "待入库", "已完成"]),
        field("due", t("th.arrival"), item.due || today(), "date")
      ]
    },
    materials: {
      title: item.id ? t("modal.materialEdit") : t("modal.materialNew"),
      fields: [
        field("id", t("th.materialNo"), item.id || nextId("M")),
        field("name", t("th.name"), item.name || ""),
        select("category", t("th.category"), item.category || "原材料", ["原材料", "电子件", "包材", "半成品", "成品"]),
        field("stock", t("th.stock"), item.stock || 0, "number"),
        field("unit", t("th.unit"), item.unit || "pcs"),
        field("safety", t("th.safety"), item.safety || 0, "number"),
        field("warehouse", t("th.warehouse"), item.warehouse || "一号仓")
      ]
    },
    production: {
      title: item.id ? t("modal.productionEdit") : t("modal.productionNew"),
      fields: [
        field("id", t("th.workOrderNo"), item.id || nextId("MO")),
        field("product", t("th.product"), item.product || ""),
        field("plan", t("th.plan"), item.plan || 1, "number"),
        field("done", t("th.done"), item.done || 0, "number"),
        field("line", t("th.line"), item.line || ""),
        select("status", t("th.status"), item.status || "生产中", ["生产中", "已完工", "暂停"]),
        field("due", t("th.due"), item.due || today(), "date")
      ]
    },
    dailyReports: {
      title: item.id ? t("modal.dailyReportEdit") : t("modal.dailyReportNew"),
      fields: [
        hidden("id", item.id || nextId("DR")),
        searchable("materialNo", t("th.reportNo"), item.materialNo || "", bomPartNumbers(item.materialNo || ""), t("partNumber.choose")),
        field("date", t("th.date"), item.date || today(), "date"),
        select("shift", t("th.shift"), item.shift || "白班", ["白班", "中班", "夜班"]),
        field("line", t("th.line"), item.line || ""),
        field("plan", t("th.plan"), item.plan || 1, "number"),
        field("output", t("th.output"), item.output || 0, "number"),
        field("defects", t("th.defects"), item.defects || 0, "number"),
        field("downtime", t("th.downtime"), item.downtime || 0, "number"),
        field("leader", t("th.leader"), item.leader || ""),
        field("note", t("th.note"), item.note || "", "text", false)
      ]
    },
    quality: {
      title: item.id ? t("modal.qualityEdit") : t("modal.qualityNew"),
      fields: [
        field("id", t("th.qcNo"), item.id || nextId("QC")),
        field("item", t("th.item"), item.item || ""),
        select("type", t("th.type"), item.type || "来料检验", ["来料检验", "过程检验", "成品检验"]),
        select("result", t("th.result"), item.result || "合格", ["合格", "返工", "不合格"]),
        field("bad", t("th.bad"), item.bad || 0, "number"),
        field("inspector", t("th.inspector"), item.inspector || "")
      ]
    }
  };
  return common[type];
}

function field(name, label, value, type = "text", required = true) {
  return { kind: "input", name, label, value, type, required };
}

function select(name, label, value, options, placeholder = "") {
  return { kind: "select", name, label, value, options, placeholder };
}

function searchable(name, label, value, options, placeholder = "") {
  return { kind: "searchable", name, label, value, options, placeholder };
}

function hidden(name, value) {
  return { kind: "hidden", name, value };
}

function fieldHtml(field) {
  const id = `field-${field.name}`;
  if (field.kind === "hidden") {
    return `<input id="${id}" name="${field.name}" type="hidden" value="${escapeHtml(String(field.value))}" />`;
  }
  if (field.kind === "searchable") {
    const optionsJson = escapeHtml(JSON.stringify(field.options));
    return `
      <div class="form-row searchable-field" data-options="${optionsJson}">
        <label for="${id}-search">${field.label}</label>
        <input id="${id}" name="${field.name}" type="hidden" value="${escapeHtml(String(field.value))}" />
        <input id="${id}-search" type="text" class="searchable-input" placeholder="${escapeHtml(field.placeholder)}" value="${escapeHtml(String(field.value))}" oninput="updateSearchableOptions(this)" onfocus="updateSearchableOptions(this)" onkeydown="handleSearchableKey(event)" autocomplete="off" />
        <div class="searchable-list"></div>
      </div>
    `;
  }
  if (field.kind === "select") {
    return `
      <div class="form-row">
        <label for="${id}">${field.label}</label>
        <select id="${id}" name="${field.name}">
          ${field.placeholder ? `<option value="">${escapeHtml(field.placeholder)}</option>` : ""}
          ${field.options.map((option) => `<option value="${escapeHtml(option)}" ${option === field.value ? "selected" : ""}>${tv(option)}</option>`).join("")}
        </select>
      </div>
    `;
  }
  return `
    <div class="form-row">
      <label for="${id}">${field.label}</label>
      <input id="${id}" name="${field.name}" type="${field.type}" value="${escapeHtml(String(field.value))}" ${field.required ? "required" : ""} />
    </div>
  `;
}

function submitModal(event, type) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  event.currentTarget.querySelectorAll(".searchable-field").forEach((wrapper) => {
    const hiddenInput = wrapper.querySelector('input[type="hidden"]');
    const searchInput = wrapper.querySelector(".searchable-input");
    if (hiddenInput?.name && !data[hiddenInput.name]) {
      data[hiddenInput.name] = searchInput?.value.trim() || "";
    }
  });
  if (type === "partNumber") {
    addPartNumber(data.partNumber, data.existingPartNumber);
    return;
  }
  ["qty", "amount", "stock", "safety", "plan", "done", "bad", "output", "defects", "downtime"].forEach((key) => {
    if (key in data) data[key] = Number(data[key]);
  });
  upsert(type, data);
}

function nextId(prefix) {
  const stamp = Date.now().toString().slice(-6);
  return `${prefix}-${stamp}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function render() {
  document.title = t("app.title");
  document.documentElement.lang = { zh: "zh-CN", th: "th-TH", en: "en" }[state.lang] || "zh-CN";
  document.getElementById("app").innerHTML = state.user ? renderShell() : renderLogin();
}

window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY || !event.newValue) return;
  try {
    state = normalizeState(JSON.parse(event.newValue));
    render();
  } catch {
    // Ignore malformed external updates and keep the current ERP session usable.
  }
});

render();
