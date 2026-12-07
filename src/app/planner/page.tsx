import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PlannerApp from "@/components/PlannerApp";

export const metadata: Metadata = {
  title: "我的旅行计划",
  description:
    "个人旅行计划器：行程安排、日程、机票住宿记录、出行清单与预算，数据保存在本地浏览器。",
};

export default function PlannerPage() {
  return (
    <>
      <PageHeader
        label="My Trip"
        title="我的旅行计划"
        description="所有内容保存在你这台设备的浏览器里，不需要登录，也不会上传。换设备时用导出 / 导入 JSON 搬家。"
      />

      <section className="section">
        <div className="shell">
          <PlannerApp />
        </div>
      </section>
    </>
  );
}
