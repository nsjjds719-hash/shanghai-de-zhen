import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于",
  description: "关于山海的帧和背后的摄影师。",
};

export const dynamic = "force-static";

export default function AboutPage() {
  return (
    <div className="max-w-[700px] mx-auto pt-28 pb-20 px-10
      max-md:pt-20 max-md:px-5">
      <h1 className="font-serif text-2xl font-medium tracking-wider mb-10
        max-md:text-xl">
        关于
      </h1>

      <div className="space-y-6 text-sm leading-relaxed tracking-wide text-[var(--color-text)]">
        <p>
          你好，我是这个网站的创建者——一个热爱风光摄影的业余爱好者。
        </p>
        <p>
          拍照这件事开始于五年前，最初只是为了记录旅途中的风景。慢慢地它变成了看世界的另一种方式——开始注意光线的变化、云的形状、风的痕迹。相机像一个借口，让我有理由去更远的地方，更早地起床，更耐心地等待。
        </p>
        <p>
          这个网站是我的视觉日记。这里收集的每一张照片背后，都有一段等待、一阵风、或一次意料之外的相遇。
        </p>

        <h2 className="font-serif text-lg font-medium tracking-wider pt-4 pb-1">
          关于器材
        </h2>
        <p>
          主力机是 Sony A7R5。三支镜头：FE 14mm f/1.8 GM、FE 24-70mm f/2.8 GM II、
          FE 70-200mm f/2.8 GM II。不追求器材的全面，够用就好。
        </p>

        <h2 className="font-serif text-lg font-medium tracking-wider pt-4 pb-1">
          联系方式
        </h2>
        <p className="text-[var(--color-text-muted)]">
          如果有摄影相关的问题、合作意向，或者只是想聊聊风光摄影——
          欢迎通过以下方式找到我。
        </p>
        <ul className="list-none space-y-2 text-[var(--color-text-muted)]">
          <li>📧 photo@shanhais.com</li>
          <li>📷 Instagram: @shanhais</li>
          <li>📱 小红书: @山海的风光日记</li>
        </ul>
      </div>
    </div>
  );
}
