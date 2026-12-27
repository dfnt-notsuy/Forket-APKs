# Forket for Android

<p align="center">
  Ứng dụng Android của dự án Locket Dio để chụp, chia sẻ và xem lại những khoảnh khắc cùng bạn bè trên Locket.
</p>

<p align="center">
  <a href="https://github.com/dfnt-notsuy/Forket-APKs/releases/latest"><img src="https://img.shields.io/github/v/release/dfnt-notsuy/Forket-APKs?label=phi%C3%AAn%20b%E1%BA%A3n&amp;color=blue" alt="Phiên bản mới nhất" /></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/Gi%E1%BA%A5y%20ph%C3%A9p-MIT-yellow.svg" alt="Giấy phép MIT" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Android-12%2B-3DDC84?logo=android&amp;logoColor=white" alt="Android 12 trở lên" />
  <img src="https://img.shields.io/badge/Kotlin-2.5.0-7F52FF?logo=kotlin&amp;logoColor=white" alt="Kotlin 2.5.0" />
  <img src="https://img.shields.io/badge/Compose%20Multiplatform-1.13.0--rc01-4285F4?logo=jetpackcompose&amp;logoColor=white" alt="Compose Multiplatform 1.13.0-rc01" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/AGP-9.1.1-34A853?logo=android&amp;logoColor=white" alt="Android Gradle Plugin 9.1.1" />
  <img src="https://img.shields.io/badge/Gradle-9.3.1-02303A?logo=gradle&amp;logoColor=white" alt="Gradle 9.3.1" />
  <img src="https://img.shields.io/badge/Firebase%20BOM-35.2.0-FFCA28?logo=firebase&amp;logoColor=black" alt="Firebase BOM 35.2.0" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Miuix-0.9.5--rc06-4D6AFF" alt="Miuix 0.9.5-rc06" />
  <img src="https://img.shields.io/badge/COUI-17.0.1-00A9F4" alt="COUI 17.0.1" />
</p>

<p align="center">
  <a href="https://github.com/dfnt-notsuy/Forket-APKs/releases/latest">📥 Tải APK mới nhất</a>
  ·
  <a href="https://github.com/dfnt-notsuy/Forket-APKs/issues">🐛 Báo lỗi / góp ý</a>
</p>

<p align="center">
  <a href="https://t.me/Forket_Android"><img src="https://img.shields.io/badge/K%C3%AAnh%20Telegram-Tham%20gia-26A5E4?logo=telegram&amp;logoColor=white" alt="Kênh Telegram" /></a>
  <a href="https://t.me/+9Hh-mUgOejU4ZDI9"><img src="https://img.shields.io/badge/Nh%C3%B3m%20chat-Tham%20gia-26A5E4?logo=telegram&amp;logoColor=white" alt="Nhóm chat Telegram" /></a>
</p>

Forket là ứng dụng Android bên thứ ba, không phải ứng dụng chính thức và không được Locket bảo trợ. Repository này dùng để đăng README và các bản APK phát hành.

## 📚 Mục lục

- [✨ Tính năng](#features)
  - [📸 Camera và đăng khoảnh khắc](#camera)
  - [👥 Bạn bè và khoảnh khắc](#friends)
  - [💬 Tin nhắn và nhóm](#chat)
  - [🧩 Widget màn hình chính](#widget)
  - [🎨 Giao diện và chủ đề](#appearance)
  - [🔄 Đồng bộ và tự động hóa](#sync)
  - [🛠️ Hồ sơ, cài đặt và công cụ](#account)
- [📥 Tải và cài đặt](#install)
- [🔄 Cập nhật trong ứng dụng](#updates)
- [📱 Yêu cầu và quyền ứng dụng](#permissions)
- [⚠️ Lưu ý](#notes)
- [🤝 Cộng đồng và hỗ trợ](#support)
- [🙏 Credits](#credits)

<a id="features"></a>
## ✨ Tính năng

<a id="camera"></a>
### 📸 Camera và đăng khoảnh khắc

- Chụp ảnh hoặc quay video bằng camera trước/sau, hoặc chọn nội dung từ thư viện.
- Xem trước GPU liên tục; menu neo gom các công cụ và điều khiển chụp.
- Cắt ảnh, chỉnh khung hình, cắt ngắn video và xử lý nội dung trước khi đăng.
- Dùng AI tách chủ thể để tạo nền camera; giữ nguyên nền PNG trong suốt khi xử lý.
- Duyệt khung ảnh đơn theo danh mục, xem hiệu ứng tráng ảnh của bộ lọc AI; danh mục từ xa và camera LUT được lưu cache để mở lại nhanh hơn.
- Mở rộng bộ lọc màu với LUT .cube tùy chỉnh, chỉnh tông màu, lưới căn bố cục và thước cân bằng ảo theo cảm biến.
- Thêm hình nền động riêng tư và preset Zyx; cải thiện chụp ảnh tĩnh theo cảm biến, bổ sung tùy chọn chụp nhanh.
- Trên Android 14 trở lên, chụp ảnh Ultra HDR và xem trước HLG 10-bit khi thiết bị hỗ trợ.
- Thêm caption, gửi @mention theo hàng đợi và tạo caption chứa liên kết có thể chạm mở; Caption Studio có bộ chọn màu, caption chuyển động và ảnh bìa tùy chỉnh.
- Tạo caption Fitness lấy số bước, quãng đường và buổi tập gần đây qua Health Connect; hỗ trợ cảm biến hoạt động làm nguồn dự phòng và chọn chỉ số trong Studio.
- Giữ loại overlay Steps và Workout qua tải lên trực tiếp lẫn chỉnh sửa thủ công; dùng dữ liệu thời tiết từ overlay Locket.
- Studio hợp nhất overlay Dio với chú thích từ backend Locket US và Remote Config, lọc theo khu vực/trạng thái khả dụng và giữ overlay chiến dịch còn hoạt động.
- Cửa sổ quyền Health Connect thích ứng với theme; thao tác cấp quyền tự xuống dòng trên màn hình hẹp và tiêu đề dài không che các nút.
- Caption âm nhạc và phần xem trước bài đăng nhạc dùng equalizer mượt hơn; chỉ chạy hoạt ảnh khi nhạc đang phát.
- Mở liên kết caption trong trình chỉnh sửa, lịch sử và widget.
- Khi xuất video, giữ lớp phủ caption và âm thanh; GIF động giữ thời gian hiển thị từng khung.
- Chọn người xem: riêng tư, tất cả bạn bè hoặc những người bạn được chọn; lưu ảnh/video về thiết bị.
- Áp dụng bộ lọc màu với xem trước; tùy chỉnh camera, bố cục và khung ảnh.
- Chạy đồng thời hiệu ứng đặt lại biến đổi camera và hiệu ứng hiện ảnh trong phản hồi để thao tác liền mạch.
- Giữ nhãn kiểu camera/bộ lọc, tiến trình tải lên và số bài mới hiển thị khi rời trang; Filter Studio có vòng đời chuyển cảnh riêng với thời lượng ngắn hơn.
<a id="friends"></a>
### 👥 Bạn bè và khoảnh khắc

- Xem danh sách bạn bè, tìm kiếm và gửi hoặc xử lý lời mời kết bạn.
- Xem lịch sử khoảnh khắc theo người đăng; mở trình xem riêng theo ngày và chia sẻ từ đó.
- Catch Up hiển thị nội dung đã lưu sớm hơn qua bộ thẻ vuốt và có lối tắt Widget.
- Monthly Rewind tải nội dung theo trang, có thể tiếp tục sau khi tạm dừng và xuất video với phương án dự phòng được cải thiện.
- Nguồn cấp cache theo tài khoản có thể xem ngoại tuyến; ảnh lỗi được thử tải lại khi mạng hồi phục, video Story được cache và dữ liệu xuất chia sẻ tạm được giới hạn.
- Gộp khoảnh khắc từ cache và các trang tải thêm theo thứ tự ổn định; cache ảnh được tách theo tài khoản.
- Mở rộng cache ảnh trên đĩa và tăng số yêu cầu HTTP dùng chung được xử lý đồng thời.
- Xem lịch hoạt động, chuỗi ngày đăng và phần tóm tắt hoạt động/lượt cảm xúc rõ ràng hơn.
- Cải thiện độ tương phản và bố cục tháng của lịch POP.
- Làm mượt thao tác chuyển tháng trên lịch và làm mới nguồn cấp đã lọc ở chế độ nền mỗi 30 giây mà không làm gián đoạn nội dung đang xem.
- Xem Rollcall theo tuần, thả cảm xúc và bình luận; lưu mốc bình luận đã xem riêng cho từng bài. Tính năng đăng bài Rollcall hiện chưa khả dụng.
- Dữ liệu bạn bè được đồng bộ theo từng phần để cập nhật nội dung mới hiệu quả hơn.

<a id="chat"></a>
### 💬 Tin nhắn và nhóm

- Xem cuộc trò chuyện, tin nhắn, biểu cảm và nội dung khoảnh khắc.
- Nhận thông báo chat với nội dung phong phú hơn, trả lời nhanh ngay trên thông báo; đồng bộ thông báo nền được cải thiện.
- Tự phát video đang hiển thị trong cuộc trò chuyện.
- Giữ reaction và bản xem trước reaction khi làm mới dữ liệu cũ; nhận diện thông báo reaction và cải thiện tải lịch sử hội thoại theo thứ tự đảo ngược.
- Tinh chỉnh hội thoại nhóm và hoạt động nền; kết nối chat nhóm qua socket chính thức kèm phương án dự phòng cũ.
- Cải thiện cử chỉ vuốt chuyển trang và ưu tiên tần số quét cao nhất mà thiết bị hỗ trợ.
- Cử chỉ kéo dọc để làm mới không chiếm thao tác vuốt ngang chuyển trang.
- Tạo nhóm chat, quản lý thành viên, đổi tên, cập nhật ảnh nhóm và tắt thông báo.
- Tải lại hoặc gửi lại tin nhắn khi gặp lỗi mạng.

<a id="widget"></a>
### 🧩 Widget màn hình chính

- Hiển thị khoảnh khắc bạn bè trên màn hình chính Android.
- Chọn khung có sẵn hoặc dùng khung PNG tùy chỉnh; điều chỉnh viền, màu, kích thước và góc bo.
- Mở caption liên kết trực tiếp từ widget.
- Hỗ trợ lối tắt Widget để mở nhanh bộ thẻ Catch Up và áp dụng theme POP cho widget.
- Widget đồng bộ định kỳ; Android có thể giới hạn cập nhật nền theo chế độ pin của thiết bị.

<a id="appearance"></a>
### 🎨 Giao diện và chủ đề

- Tùy chỉnh màu chuyển sắc Locketism và màu nhấn.
- Màn hình chọn chủ đề, bố cục Cài đặt và điều hướng được làm mới; các bề mặt, toast và trạng thái tải dùng chung được tinh chỉnh đồng bộ.
- Bổ sung theme POP với bảng màu, họa tiết, đường viền và bóng đổ có thể tùy chỉnh; áp dụng phong cách POP trên Camera, Trò chuyện, Lịch sử, Rollcall, Mạng xã hội, Hồ sơ, Cài đặt, Công cụ và Widget.
- Chuyển các điều khiển dùng chung và bề mặt Liquid Glass sang COUI; mở rộng bản dịch giao diện tiếng Anh và tiếng Việt.
- Thêm hiệu ứng tuyết rơi tương tác với thao tác lắc/chạm, 6 biểu tượng launcher chủ đề âm nhạc, 2 biểu tượng Giáng sinh và biểu tượng Năm Ngọ.
- Tinh chỉnh lớp nền/tiền cảnh adaptive icon, khoảng đệm biểu tượng mặc định và kích thước trái tim đơn sắc; thêm lối tắt theo ngôn ngữ tới Camera, Lịch sử và Tin nhắn.
- Dùng chung hình nền Locketism giữa các trang.
- Tôn trọng cài đặt tắt hoạt ảnh của hệ thống trong hiệu ứng tải, chào mừng, chia sẻ và tua lại; thao tác kéo giảm chấn kết thúc theo ngưỡng hiển thị hoạt ảnh.
- Đồng bộ màu với chủ đề hồ sơ chia sẻ.
- Tự điều chỉnh tương phản của lớp phủ và thanh hệ thống theo hình nền tối.
- Hộp thoại dùng màu theo đúng ngữ cảnh giao diện; điều khiển media thích ứng hơn với kích thước màn hình.
- Có thể giới hạn tần số quét, tùy chỉnh reaction nhanh và bật/tắt hoạt ảnh reaction.
- Các chuyển cảnh giữ lại trạng thái camera, bộ lọc, tiến trình tải lên và số bài mới; Filter Studio dùng thời lượng ngắn hơn.

<a id="sync"></a>
### 🔄 Đồng bộ và tự động hóa

- Nhận cấu hình dịch vụ và trạng thái tính năng từ xa qua Remote Config với kiểm tra HTTPS; tài nguyên ứng dụng có thể được phân phối từ VPS.
- Đọc hội thoại, tin nhắn và khoảnh khắc qua Firestore v1 gRPC, có DIO làm phương án dự phòng; đồng bộ bù dữ liệu bạn bè theo từng phần.
- Đọc reaction, số liệu, quan hệ bạn bè, lời mời và danh sách chặn qua gRPC; làm mới dữ liệu xã hội từ luồng cập nhật trực tiếp.
- Theo dõi cập nhật Firestore theo từng tài khoản và gom cursor thông báo.
- Tự động hóa streak có thể lên lịch chạy lúc 12:00, 18:00 và 22:00 theo giờ Việt Nam.
- Khôi phục phiên Auto-Streak đã liên kết mà vẫn giữ thiết lập đã lưu.
- Lưu cache media Auto-Streak trên VPS trước khi đăng để tăng độ ổn định khi gửi nội dung.
- Khôi phục phiên streak sau khi đăng nhập, xử lý an toàn khi refresh token luân chuyển và tăng độ ổn định của token App Check.
- Bổ sung chẩn đoán tải lên để dễ xác định lỗi hơn.<a id="account"></a>
### 🛠️ Hồ sơ, cài đặt và công cụ

- Xem thông tin hồ sơ, trạng thái gói và thống kê tải lên.
- Cá nhân hóa ảnh bìa thẻ hồ sơ, căn chỉnh ảnh và xem trước kiểu hiển thị theo theme; màn hình hồ sơ và thành viên được làm mới.
- Hướng dẫn bắt đầu giúp người mới làm quen chức năng và hoàn tất các bước thiết lập ban đầu.
- Chuyển đổi giữa các tài khoản đã lưu trên thiết bị.
- Đồng bộ theme POP trên thẻ hồ sơ, thử tải lại tài nguyên thẻ bạn bè còn thiếu và tách cache hồ sơ theo tài khoản đang hoạt động.
- Làm mới giao diện điện thoại xem trước lời mời Celebrity và bản xem trước Widget.
- Ghi nhớ tùy chọn camera và Widget; tải thiết lập an toàn hơn khi ứng dụng khởi động.
- Thu gọn tiêu đề mở rộng trên trang biểu tượng ứng dụng POP và trang mời bạn bè.
- Tùy chỉnh giao diện, cử chỉ điều hướng và cài đặt camera.
- Các công cụ tài khoản gồm quản lý lời mời, thông tin Celebrity, xuất dữ liệu và hỗ trợ khôi phục chuỗi. Một số công cụ phụ thuộc quyền của tài khoản hoặc dịch vụ.
<a id="install"></a>
## 📥 Tải và cài đặt

1. Mở [Releases](https://github.com/dfnt-notsuy/Forket-APKs/releases/latest) và tải APK của phiên bản muốn cài.
2. Nếu có nhiều biến thể, chọn đúng kiến trúc thiết bị; chọn bản universal nếu release có cung cấp.
3. Mở APK trên điện thoại và làm theo hướng dẫn cài đặt của Android. Có thể cần cho phép ứng dụng tải APK được cài ứng dụng.
4. Khi có phiên bản mới, cài APK mới để cập nhật. Android chỉ cho cập nhật trực tiếp nếu bản mới được ký bằng cùng khóa với bản đang cài.
5. Chọn kênh cập nhật Release hoặc Nightly nếu muốn dùng bản phát hành ổn định hoặc bản thử nghiệm.

<a id="updates"></a>
## 🔄 Cập nhật trong ứng dụng

- Ứng dụng tự kiểm tra phiên bản mới khi mở; có thể kiểm tra thủ công trong Cài đặt.
- Xem nội dung bản cập nhật, tải trước APK và chọn đúng ABI thiết bị; gói cài đặt được tải trực tiếp từ GitHub Releases.
- Sau khi tải, mở trình cài đặt ứng dụng của Android. Nếu tải thất bại, có thể mở GitHub Release hoặc kênh Telegram để tải thủ công.

<a id="permissions"></a>
## 📱 Yêu cầu và quyền ứng dụng

- Android 12 trở lên.
- Cần kết nối Internet để đăng nhập, đồng bộ nội dung và sử dụng các dịch vụ trực tuyến.
- Camera dùng khi chụp ảnh/quay video; micro dùng khi quay video có tiếng.
- Quyền ảnh và video dùng để chọn nội dung tải lên hoặc lưu nội dung về thiết bị.
- Vị trí và thông báo chỉ cần cấp khi bạn sử dụng tính năng tương ứng.

Bạn có thể xem Điều khoản sử dụng và Chính sách quyền riêng tư trong ứng dụng. Android cho phép xem lại hoặc thu hồi quyền đã cấp trong phần cài đặt hệ thống.

<a id="notes"></a>
## ⚠️ Lưu ý

Một số tính năng cần đăng nhập, quyền phù hợp hoặc gói tài khoản tương ứng. Khả năng hoạt động cũng có thể thay đổi khi dịch vụ Locket hoặc các dịch vụ liên quan cập nhật.

Tính năng đăng bài Rollcall hiện chưa khả dụng.
<a id="support"></a>
## 🤝 Cộng đồng và hỗ trợ

- [Báo lỗi / góp ý trên GitHub](https://github.com/dfnt-notsuy/Forket-APKs/issues)
- [Kênh Telegram](https://t.me/Forket_Android)
- [Nhóm chat Telegram](https://t.me/+9Hh-mUgOejU4ZDI9)

Khi báo lỗi, hãy ghi phiên bản Forket và phiên bản Android. Không đăng mật khẩu, mã xác thực, token đăng nhập hoặc dữ liệu riêng tư lên issue công khai.

<a id="credits"></a>
## 🙏 Credits

Cảm ơn các dự án và nguồn tài nguyên đã đóng góp hoặc truyền cảm hứng cho Forket:

- [Miuix](https://github.com/compose-miuix-ui/miuix) — Miuix theme.
- [COUI](https://github.com/suqi8/coui) — COUI theme.
- [Photobooth Frames](https://photo.freehihi.com/app) — khung ảnh.
- [Locket-Dio Project](https://github.com/doi2523/Client-Locket-Dio) — dự án nền tảng.
- [Solar Icons](https://solar-icons.dev/icons) — biểu tượng.
- Và nhiều dự án, tác giả, nguồn tham khảo khác mà chúng tôi chưa kịp liệt kê đầy đủ.

---

Forket được phát triển trong dự án Locket Dio. Tên và nhãn hiệu Locket thuộc về chủ sở hữu tương ứng.
