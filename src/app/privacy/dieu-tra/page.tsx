import type { Metadata } from "next";
import Link from "next/link";
import { Lang, PolicyLayout, PolicySection } from "@/components/policy/policy-layout";
import { profile } from "@/content/site";

export const metadata: Metadata = {
  title: "Chính sách Điều tra ngoại nghiệp",
  description: "Chính sách quyền riêng tư của ứng dụng SamField (Điều tra ngoại nghiệp).",
  alternates: { canonical: "/privacy/dieu-tra" },
};

export default function DieuTraPolicyPage() {
  return (
    <PolicyLayout
      app="SamField (Điều tra ngoại nghiệp)"
      meta={[
        { label: "Phiên bản", value: "1.0" },
        { label: "Ngày hiệu lực", value: "17/12/2026" },
        { label: "Ứng dụng", value: "SamField (Điều tra ngoại nghiệp)" },
        { label: "Đơn vị phát triển", value: profile.name },
        { label: "Đơn vị ghi trên ứng dụng", value: "Tổ NCPT - SAMCOM" },
        { label: "Liên hệ", value: "dev.pth@icloud.com · Hải Phòng · +84 889 253 238" },
      ]}
    >
      <PolicySection title="1) Mục đích thu thập dữ liệu / Purpose of Data Collection">
        <p>
          <Lang>VI</Lang>
          SamField (Điều tra ngoại nghiệp) dùng để thu thập đối tượng điều tra ngoài thực địa: định vị trên bản đồ, vẽ điểm–đường–vùng, nhập thuộc tính (kể cả bằng giọng nói), đính kèm ảnh và video, tải dự án cùng bản đồ nền để làm việc offline, lưu trên máy và đồng bộ lên máy chủ của đơn vị vận hành khi có mạng. Ứng dụng chỉ xử lý dữ liệu cần cho các việc này.
        </p>
        <p>
          <Lang>EN</Lang>
          SamField (Điều tra ngoại nghiệp) is used to collect field-survey objects: map positioning, drawing points, lines and polygons, entering attributes (including by speech), attaching photos and videos, downloading a project and basemap for offline work, storing data on the device, and syncing to the operating organization&apos;s server when a network is available. The app processes only data needed for these tasks.
        </p>
      </PolicySection>

      <PolicySection title="2) Dữ liệu chúng tôi thu thập / Data We Collect">
        <p>
          <Lang>VI</Lang>
          Tùy tài khoản và cách sử dụng, ứng dụng có thể xử lý:
        </p>
        <ul>
          <li>Thông tin tài khoản và thiết bị: tên đăng nhập, mật khẩu, hồ sơ người dùng (họ tên, ảnh đại diện nếu cập nhật), chứng chỉ kích hoạt thiết bị, phiên đăng nhập trên máy.</li>
          <li>Đối tượng điều tra trên bản đồ: hình học điểm, đường hoặc vùng, thuộc tính đối tượng, mã đối tượng, độ chính xác, thời điểm tạo hoặc chỉnh sửa, người tạo trong phạm vi dự án / khu vực được giao.</li>
          <li>Ảnh và video đính kèm đối tượng, do người dùng chụp hoặc chọn từ thư viện.</li>
          <li>Nội dung thuộc tính nhập bằng giọng nói: micro và nhận dạng giọng nói chuyển lời nói thành chữ để điền vào trường thuộc tính; ứng dụng lưu kết quả dạng văn bản cùng đối tượng, không lưu mẫu giọng nói để huấn luyện mô hình.</li>
          <li>Vị trí thiết bị khi đang dùng bản đồ, để đưa camera bản đồ tới vị trí hiện tại và hỗ trợ ghi nhận hiện trường.</li>
          <li>Gói dữ liệu offline đã tải về máy theo dự án: cấu hình dự án, lớp vector, chỉ mục đối tượng và bản đồ nền (ví dụ PMTiles, MBTiles, SQLite).</li>
          <li>Dữ liệu kỹ thuật cần để đăng nhập, đồng bộ và xử lý lỗi: trạng thái đồng bộ, danh sách đối tượng chờ đẩy hoặc đã đồng bộ.</li>
        </ul>
        <p>
          <Lang>EN</Lang>
          Depending on the account and how the app is used, it may process:
        </p>
        <ul>
          <li>Account and device information: username, password, user profile (name and avatar if updated), the device activation credential, and the on-device session.</li>
          <li>Survey objects on the map: point, line or polygon geometry, object attributes, object codes, accuracy, creation or edit time, and creator within the assigned project or area.</li>
          <li>Photos and videos attached to an object, captured or selected by the user.</li>
          <li>Attribute text entered by speech: the microphone and speech recognition turn speech into text for attribute fields; the app stores the resulting text with the object and does not keep a voice template to train a model.</li>
          <li>Device location while the map is in use, to move the map camera to the current position and to support field recording.</li>
          <li>Offline packs downloaded for a project: project configuration, vector layers, feature index, and basemap tiles (for example PMTiles, MBTiles, SQLite).</li>
          <li>Technical data needed to sign in, sync, and handle errors: sync status and the list of objects pending upload or already synced.</li>
        </ul>

        <h3 className="pt-2 font-display text-base font-semibold text-bone">
          Face ID / vân tay / Face ID / fingerprint
        </h3>
        <p>
          <Lang>VI</Lang>
          Nếu người dùng bật đăng nhập nhanh, hệ điều hành xác thực Face ID hoặc vân tay trên thiết bị. Ứng dụng không nhận và không gửi mẫu sinh trắc lên máy chủ.
        </p>
        <p>
          <Lang>EN</Lang>
          If the user enables quick sign-in, the operating system checks Face ID or a fingerprint on the device. The app does not receive or upload a biometric template.
        </p>

        <h3 className="pt-2 font-display text-base font-semibold text-bone">
          Tài khoản dùng thử / Trial account
        </h3>
        <p>
          <Lang>VI</Lang>
          Tài khoản dùng thử không đẩy đối tượng và tệp đính kèm lên máy chủ. Dữ liệu dùng thử chỉ phục vụ trải nghiệm trên thiết bị theo quy tắc của phiên dùng thử.
        </p>
        <p>
          <Lang>EN</Lang>
          The trial account does not upload objects or attachments. Trial data stays for on-device exploration under the trial session rules.
        </p>
      </PolicySection>

      <PolicySection title="3) Quyền truy cập hệ thống (iOS) / iOS Permissions">
        <p>
          <Lang>VI</Lang>
          Ứng dụng có thể hỏi:
        </p>
        <ul>
          <li>Camera: chụp ảnh đại diện hoặc ảnh đính kèm đối tượng.</li>
          <li>Thư viện ảnh: chọn ảnh có sẵn cho hồ sơ hoặc đính kèm.</li>
          <li>Vị trí khi đang dùng ứng dụng: định vị trên bản đồ điều tra. Bản cài iOS có thêm dòng mục đích cho vị trí «luôn luôn» vì thư viện định vị tham chiếu quyền này; luồng trong ứng dụng là định vị khi đang mở bản đồ.</li>
          <li>Micro và nhận dạng giọng nói: nhập giá trị thuộc tính bằng giọng nói.</li>
          <li>Face ID: đăng nhập nhanh. Mẫu sinh trắc ở lại trên thiết bị.</li>
          <li>Mạng cục bộ: kết nối máy chủ API Điều tra ngoại nghiệp trên mạng LAN khi được cấu hình.</li>
        </ul>
        <p>
          Tắt một quyền trong Cài đặt iOS thì phần việc tương ứng không chạy.
        </p>
        <p>
          <Lang>EN</Lang>
          The app may request:
        </p>
        <ul>
          <li>Camera: to capture a profile photo or an attachment.</li>
          <li>Photo library: to pick an existing photo for the profile or an attachment.</li>
          <li>Location while the app is in use: to position the survey map. The iOS build also includes an &quot;always&quot; location purpose string because the location library references that permission; the in-app flow positions the map while it is open.</li>
          <li>Microphone and speech recognition: to dictate attribute values.</li>
          <li>Face ID: for quick sign-in. The biometric template stays on the device.</li>
          <li>Local network: to reach the Điều tra ngoại nghiệp API on a LAN when configured.</li>
        </ul>
        <p>
          Turning a permission off in iOS Settings stops the related feature.
        </p>
      </PolicySection>

      <PolicySection title="4) Cách chúng tôi sử dụng dữ liệu / How We Use Data">
        <p>
          <Lang>VI</Lang>
          Dữ liệu được dùng để:
        </p>
        <ul>
          <li>Đăng nhập, kích hoạt thiết bị và giữ phiên làm việc của tài khoản được cấp.</li>
          <li>Hiển thị bản đồ, vẽ và chỉnh sửa đối tượng điều tra, quản lý lớp và bản đồ nền.</li>
          <li>Lưu và đồng bộ thuộc tính, ảnh, video và trạng thái đối tượng.</li>
          <li>Giữ gói dự án offline trên máy để làm việc khi không có mạng.</li>
        </ul>
        <p>
          <Lang>EN</Lang>
          Data is used to:
        </p>
        <ul>
          <li>Sign in, activate the device, and keep the session of an issued account.</li>
          <li>Show the map, draw and edit survey objects, and manage layers and basemaps.</li>
          <li>Store and sync attributes, photos, videos, and object status.</li>
          <li>Keep an offline project pack on the device for work without a network.</li>
        </ul>
      </PolicySection>

      <PolicySection title="5) Chia sẻ dữ liệu / Data Sharing">
        <p>
          <Lang>VI</Lang>
          Ứng dụng không bán dữ liệu cá nhân. Đối tượng điều tra, thuộc tính và tệp đính kèm được gửi tới máy chủ của đơn vị vận hành khi tài khoản được phép đồng bộ. Dữ liệu có thể được cung cấp khi cơ quan có thẩm quyền yêu cầu theo pháp luật. Nhận dạng giọng nói trên iOS có thể dùng dịch vụ của hệ điều hành theo chính sách của Apple.
        </p>
        <p>
          <Lang>EN</Lang>
          The app does not sell personal data. Survey objects, attributes, and attachments are sent to the operating organization&apos;s server when the account is allowed to sync. Data may be disclosed when a competent authority requires it by law. Speech recognition on iOS may use operating-system services under Apple&apos;s policies.
        </p>
      </PolicySection>

      <PolicySection title="6) Lưu trữ và bảo mật / Data Retention and Security">
        <p>
          <Lang>VI</Lang>
          Trên máy, đối tượng, tệp đính kèm và gói offline nằm trong vùng lưu trữ của ứng dụng cho đến khi người dùng xóa chúng hoặc gỡ ứng dụng / đặt lại thiết bị theo quy trình đăng nhập. Trên máy chủ, dữ liệu đã đồng bộ được giữ để phục vụ hồ sơ điều tra cho đến khi đơn vị vận hành xóa. Phiên đăng nhập và chứng chỉ thiết bị được giữ trên máy bằng cơ chế lưu trữ bảo mật của ứng dụng. Mật khẩu không được hiển thị trên trang chính sách này.
        </p>
        <p>
          <Lang>EN</Lang>
          On the device, objects, attachments, and offline packs stay in app storage until the user deletes them or resets the device through the sign-in flow. On the server, synced data is kept for the survey record until the operating organization deletes it. The session and device credential are kept on the device with the app&apos;s secure storage. Passwords are not shown on this policy page.
        </p>
      </PolicySection>

      <PolicySection title="7) Quyền của người dùng / Your Rights">
        <p>
          <Lang>VI</Lang>
          Tùy pháp luật áp dụng, người dùng tài khoản có thể yêu cầu truy cập, sửa, hoặc xóa dữ liệu cá nhân, hoặc rút lại đồng ý đối với xử lý dựa trên đồng ý. Quyền trên iOS có thể tắt trong Cài đặt. Yêu cầu về dữ liệu đã đồng bộ gửi qua email bên dưới; đơn vị vận hành ứng dụng là nơi lưu hồ sơ trên máy chủ.
        </p>
        <p>
          <Lang>EN</Lang>
          Subject to applicable law, the account holder may request access, correction, or deletion, or withdraw consent where processing is based on consent. iOS permissions can be turned off in Settings. Requests about synced data go to the email below; the operating organization holds the server record.
        </p>
        <p>
          <strong>Liên hệ / Contact:</strong>{" "}
          <a href="mailto:dev.pth@icloud.com">dev.pth@icloud.com</a>
        </p>
      </PolicySection>

      <PolicySection title="8) Dữ liệu trẻ em / Children's Privacy">
        <p>
          <Lang>VI</Lang>
          Ứng dụng dành cho tài khoản do đơn vị cấp để điều tra ngoại nghiệp, không hướng tới trẻ em và không cố ý mở tài khoản cho trẻ em.
        </p>
        <p>
          <Lang>EN</Lang>
          The app is for accounts issued by the organization for field survey. It is not directed at children and does not knowingly open accounts for children.
        </p>
      </PolicySection>

      <PolicySection title="9) Nơi xử lý dữ liệu / Where Data Is Processed">
        <p>
          <Lang>VI</Lang>
          Dữ liệu điều tra đã đồng bộ được xử lý trên máy chủ của đơn vị vận hành ứng dụng. Chính sách này không mô tả việc chuyển dữ liệu ra ngoài Việt Nam, trừ dịch vụ hệ điều hành (ví dụ nhận dạng giọng nói của Apple) khi người dùng dùng tính năng đó.
        </p>
        <p>
          <Lang>EN</Lang>
          Synced survey data is processed on the operating organization&apos;s servers. This policy does not describe a transfer of data outside Vietnam, except operating-system services (for example Apple speech recognition) when the user uses that feature.
        </p>
      </PolicySection>

      <PolicySection title="10) Thay đổi chính sách / Policy Changes">
        <p>
          <Lang>VI</Lang>
          Chính sách có thể được cập nhật. Bản mới được đăng tại trang này. Tiếp tục dùng ứng dụng sau khi bản mới có hiệu lực có nghĩa là người dùng đã đọc bản đó.
        </p>
        <p>
          <Lang>EN</Lang>
          This policy may be updated. The new version is published on this page. Continuing to use the app after the new version takes effect means the user has read it.
        </p>
      </PolicySection>

      <PolicySection title="11) Liên hệ / Contact Us">
        <p>
          <Lang>VI</Lang>
          Câu hỏi về quyền riêng tư hoặc yêu cầu về dữ liệu cá nhân:
        </p>
        <ul>
          <li>
            Email: <a href="mailto:dev.pth@icloud.com">dev.pth@icloud.com</a>
          </li>
          <li>Địa chỉ: Việt Nam, Hải Phòng</li>
          <li>
            Điện thoại: <a href="tel:+84889253238">+84 889 253 238</a>
          </li>
        </ul>
        <p>
          <Lang>EN</Lang>
          Privacy questions or personal-data requests:
        </p>
        <ul>
          <li>
            Email: <a href="mailto:dev.pth@icloud.com">dev.pth@icloud.com</a>
          </li>
          <li>Address: Vietnam, Haiphong</li>
          <li>
            Phone: <a href="tel:+84889253238">+84 889 253 238</a>
          </li>
        </ul>
        <p>
          Chính sách ứng dụng còn lại: <Link href="/privacy/attendance">AttendanceByFace</Link>
          {" · "}
          <Link href="/privacy/mo-liet-si">Mộ liệt sĩ</Link>
          {" · "}
          <Link href="/privacy/quy-chu">Quy chủ địa chính</Link>
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
