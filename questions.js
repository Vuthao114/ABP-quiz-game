// Cơ sở dữ liệu câu hỏi của ứng dụng ABP Quiz Game
// Bao gồm đầy đủ 5 Tình huống, mỗi tình huống có 30 câu hỏi thực chiến (Tổng 150 câu hỏi)
// Được phân chia theo cấu trúc 3 Rounds độ khó tăng dần: Round 1 (5 câu), Round 2 (10 câu), Round 3 (15 câu)

const QUIZ_DATA = {
  sales: {
    title: "Bán hàng",
    description: "Rèn luyện kỹ năng phân loại lỗi thường gặp, mục tiêu bán hàng và giải pháp chốt đơn hiệu quả.",
    icon: "🛍️",
    rounds: {
      1: [
        {
          id: 1,
          text: "Doanh số của đội ngũ kinh doanh giảm 15% so với quý trước, tỷ lệ chốt giao dịch thấp chỉ đạt 8%.",
          answer: "A",
          explanation: "Đây là tập hợp các vấn đề thực tế (Hiện trạng - A) phản ánh kết quả kém cỏi hiện tại mà bộ phận kinh doanh đang gặp phải."
        },
        {
          id: 2,
          text: "Áp dụng quy trình 5 bước lọc khách hàng tiềm năng để loại bỏ các lead không có ngân sách hoặc không có quyền quyết định.",
          answer: "P",
          explanation: "Đây là một phương pháp/hành động cụ thể (Path - P) nhằm sàng lọc và cải thiện chất lượng khách hàng tiềm năng."
        },
        {
          id: 3,
          text: "Đạt tỷ lệ giữ chân khách hàng (Retention Rate) trên 85% và doanh thu tăng trưởng ổn định 20% mỗi quý.",
          answer: "B",
          explanation: "Đây là mục tiêu định lượng rõ ràng ở tương lai (Đích đến - B) mà phòng kinh doanh mong muốn đạt được."
        },
        {
          id: 4,
          text: "Khách hàng liên tục từ chối mua hàng vì chê giá sản phẩm cao hơn đối thủ cạnh tranh.",
          answer: "A",
          explanation: "Đây là khó khăn, sự từ chối thực tế đang diễn ra trong cuộc thoại bán hàng (Hiện trạng - A) khiến sales bế tắc."
        },
        {
          id: 5,
          text: "Triển khai hệ thống CRM để tự động hóa việc nhắc lịch chăm sóc khách hàng sau 3 ngày không tương tác.",
          answer: "P",
          explanation: "Đây là việc áp dụng công cụ và hành trình xử lý cụ thể (Path - P) để tối ưu hoạt động chăm sóc khách hàng."
        }
      ],
      2: [
        {
          id: 6,
          text: "Nhân viên kinh doanh dành quá nhiều thời gian giải thích tính năng sản phẩm thay vì khai thác nỗi đau thực tế của khách hàng.",
          answer: "A",
          explanation: "Đây là một thói quen bán hàng sai lầm, phản ánh thực trạng thiếu kỹ năng của nhân viên (Hiện trạng - A)."
        },
        {
          id: 7,
          text: "Khách hàng tự tin giới thiệu sản phẩm của chúng ta cho bạn bè, đối tác mà không cần bất kỳ chính sách hoa hồng nào.",
          answer: "B",
          explanation: "Đây là trạng thái khách hàng cuồng nhiệt, là kết quả lý tưởng ở tương lai (Đích đến - B) mà doanh nghiệp hướng tới."
        },
        {
          id: 8,
          text: "Đào tạo đội ngũ sales sử dụng mô hình SPIN (Situation, Problem, Implication, Need-payoff) để đặt câu hỏi gợi mở vấn đề.",
          answer: "P",
          explanation: "Đào tạo và áp dụng một khung tư duy/kỹ năng đặt câu hỏi là giải pháp hành động cụ thể (Path - P)."
        },
        {
          id: 9,
          text: "90% khách hàng mới đồng ý đặt lịch hẹn demo sản phẩm ngay trong cuộc gọi lạnh (cold call) đầu tiên.",
          answer: "B",
          explanation: "Đây là một chỉ số đầu ra thành công vượt trội ở tương lai (Đích đến - B) của chiến dịch telesales."
        },
        {
          id: 10,
          text: "Mất trung bình 45 ngày để chốt một hợp đồng do quy trình phê duyệt nội bộ phía khách hàng quá phức tạp.",
          answer: "A",
          explanation: "Đây là nút thắt cổ chai về mặt thời gian và thủ tục ở hiện tại (Hiện trạng - A) làm chậm chu kỳ bán hàng."
        },
        {
          id: 11,
          text: "Xây dựng tài liệu 'Xử lý phản đối chuẩn' (Objection Handling Playbook) bao gồm 20 tình huống thường gặp nhất.",
          answer: "P",
          explanation: "Tạo lập tài liệu hướng dẫn và bộ công cụ hỗ trợ bán hàng là hành động thiết lập con đường đi (Path - P)."
        },
        {
          id: 12,
          text: "Nhân viên sales cảm thấy kiệt sức, mất động lực và tỷ lệ nghỉ việc trong phòng kinh doanh lên tới 40% mỗi năm.",
          answer: "A",
          explanation: "Đây là thực trạng báo động đỏ về nhân sự và tinh thần làm việc trong nội bộ đội ngũ kinh doanh (Hiện trạng - A)."
        },
        {
          id: 13,
          text: "Trở thành đối tác chiến lược được khách hàng tin cậy, tham vấn ý kiến trước khi họ đưa ra quyết định đầu tư công nghệ.",
          answer: "B",
          explanation: "Đây là vị thế thương hiệu uy tín trong tâm trí khách hàng ở tương lai (Đích đến - B) mà doanh nghiệp muốn đạt."
        },
        {
          id: 14,
          text: "Tổ chức các buổi diễn tập bán hàng (Role-play) định kỳ vào sáng thứ Hai hàng tuần để luyện tập kỹ năng thương lượng giá.",
          answer: "P",
          explanation: "Đây là một hoạt động thực hành, rèn luyện định kỳ để nâng cao năng lực thực chiến (Path - P)."
        },
        {
          id: 15,
          text: "Tỷ lệ chuyển đổi từ khách hàng dùng thử (Trial) sang trả phí (Paid) đạt mốc 35% trong vòng 6 tháng tới.",
          answer: "B",
          explanation: "Đây là mục tiêu tỷ lệ chuyển đổi cụ thể kèm thời hạn ở tương lai (Đích đến - B) cần chinh phục."
        }
      ],
      3: [
        {
          id: 16,
          text: "Khách hàng đồng ý ký hợp đồng nhưng liên tục trì hoãn việc thanh toán đợt 1 với nhiều lý do khác nhau.",
          answer: "A",
          explanation: "Đây là vấn đề trì hoãn sau bán hàng đang xảy ra trực tiếp gây ảnh hưởng xấu tới dòng tiền (Hiện trạng - A)."
        },
        {
          id: 17,
          text: "Thiết lập chính sách 'Đặt cọc giữ chỗ có hoàn lại' trong vòng 7 ngày để giảm rào cản tâm lý mua hàng ban đầu.",
          answer: "P",
          explanation: "Đây là một chính sách bán hàng mới được ban hành để giải quyết nỗi sợ mua hàng của khách (Path - P)."
        },
        {
          id: 18,
          text: "Hợp đồng được ký kết thành công và thanh toán 100% giá trị trong vòng 24 giờ sau khi gửi báo giá.",
          answer: "B",
          explanation: "Đây là trạng thái giao dịch lý tưởng, dòng tiền đổ về nhanh chóng và gọn gàng ở tương lai (Đích đến - B)."
        },
        {
          id: 19,
          text: "Nhân viên bán hàng hứa hẹn quá đà về tính năng sản phẩm để chốt đơn, dẫn đến việc đội vận hành không thể đáp ứng sau đó.",
          answer: "A",
          explanation: "Đây là hành vi sai lệch trong bán hàng ở hiện tại (Hiện trạng - A) tạo ra khủng hoảng vận hành về sau."
        },
        {
          id: 20,
          text: "Xác định rõ chân dung khách hàng mục tiêu (ICP) và chỉ tập trung tiếp cận những doanh nghiệp có quy mô trên 50 nhân sự.",
          answer: "P",
          explanation: "Đây là chiến lược định vị và sàng lọc đối tượng mục tiêu trước khi tiếp cận (Path - P)."
        },
        {
          id: 21,
          text: "Doanh nghiệp sở hữu một phễu bán hàng tự động hoạt động liên tục, mang về 100 khách hàng tiềm năng chất lượng cao mỗi ngày.",
          answer: "B",
          explanation: "Đây là hệ thống phễu bán hàng đã vận hành hoàn chỉnh và đem lại quả ngọt liên tục ở tương lai (Đích đến - B)."
        },
        {
          id: 22,
          text: "Nhân viên sales không ghi chép lịch sử trao đổi, dẫn đến việc khi bàn giao khách hàng phải hỏi lại từ đầu khiến khách khó chịu.",
          answer: "A",
          explanation: "Đây là sự thiếu chuyên nghiệp trong quy trình làm việc hiện tại, gây mất điểm với khách hàng (Hiện trạng - A)."
        },
        {
          id: 23,
          text: "Sử dụng kỹ thuật 'Chốt đơn giả định' (Assumptive Close) bằng cách hỏi khách hàng về thời gian giao hàng mong muốn.",
          answer: "P",
          explanation: "Đây là kỹ thuật chốt sales cụ thể áp dụng vào cuối cuộc đối thoại (Path - P)."
        },
        {
          id: 24,
          text: "Quy trình mua hàng được tối ưu hóa đến mức khách hàng có thể tự thực hiện thanh toán online chỉ với 3 cú click chuột.",
          answer: "B",
          explanation: "Đây là trải nghiệm mua hàng tiện lợi tối đa mà doanh nghiệp muốn thiết lập thành công ở tương lai (Đích đến - B)."
        },
        {
          id: 25,
          text: "Đội ngũ sales chỉ tập trung săn lùng khách hàng mới mà bỏ quên việc bán thêm (upsell) cho nhóm khách hàng cũ đang trung thành.",
          answer: "A",
          explanation: "Đây là lỗi chiến lược khai thác khách hàng sai lầm, lãng phí tài nguyên sẵn có (Hiện trạng - A)."
        },
        {
          id: 26,
          text: "Xây dựng chương trình khách hàng thân thiết (Loyalty Program) tặng điểm thưởng và ưu đãi đặc quyền cho các đơn hàng tiếp theo.",
          answer: "P",
          explanation: "Đây là giải pháp / chương trình cụ thể nhằm kích thích khách hàng cũ quay lại mua thêm (Path - P)."
        },
        {
          id: 27,
          text: "Doanh thu trung bình trên mỗi khách hàng (ARPU) tăng gấp đôi nhờ chiến lược combo và bán chéo sản phẩm hiệu quả.",
          answer: "B",
          explanation: "Đây là chỉ số tài chính lý tưởng thể hiện doanh thu tăng trưởng trên mỗi đơn hàng ở tương lai (Đích đến - B)."
        },
        {
          id: 28,
          text: "Nhân viên kinh doanh bị bối rối và im lặng khi khách hàng so sánh trực tiếp sản phẩm với đối thủ cạnh tranh giá rẻ hơn.",
          answer: "A",
          explanation: "Đây là trạng thái bị động và yếu kém về kỹ năng xử lý phản đối của nhân viên hiện tại (Hiện trạng - A)."
        },
        {
          id: 29,
          text: "Tiến hành phân tích SWOT đối thủ cạnh tranh trực tiếp và trang bị cho sales bộ tài liệu so sánh tính năng độc quyền.",
          answer: "P",
          explanation: "Đây là hoạt động nghiên cứu chuẩn bị công cụ cạnh tranh cho đội ngũ (Path - P)."
        },
        {
          id: 30,
          text: "Nhân viên sales tự tin làm chủ buổi thuyết trình, nêu bật được 3 điểm độc nhất (USP) giúp đánh bại hoàn toàn đối thủ cạnh tranh.",
          answer: "B",
          explanation: "Đây là năng lực lý tưởng của đội ngũ bán hàng khi đã đạt trạng thái đào tạo xuất sắc ở tương lai (Đích đến - B)."
        }
      ]
    }
  },
  business: {
    title: "Kinh doanh",
    description: "Phát triển tư duy quản trị, vận hành hệ thống và thiết lập mô hình kinh doanh bền vững.",
    icon: "🏢",
    rounds: {
      1: [
        {
          id: 1,
          text: "Chi phí vận hành tăng vọt trong khi doanh thu dậm chân tại chỗ khiến lợi nhuận ròng giảm 20%.",
          answer: "A",
          explanation: "Đây là thực trạng thâm hụt và giảm sút hiệu quả tài chính của doanh nghiệp ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 2,
          text: "Cắt giảm 15% chi phí không cần thiết bằng cách đàm phán lại hợp đồng thuê văn phòng và chuyển sang phần mềm quản lý cloud.",
          answer: "P",
          explanation: "Đây là hành động cụ thể và phương pháp cắt giảm chi phí để tối ưu hóa nguồn lực (Path - P)."
        },
        {
          id: 3,
          text: "Đạt biên lợi nhuận ròng tối thiểu 25% và duy trì mức tăng trưởng doanh thu 15% mỗi năm.",
          answer: "B",
          explanation: "Đây là đích đến mục tiêu tài chính định lượng rõ ràng mà doanh nghiệp hướng tới ở tương lai (Đích đến - B)."
        },
        {
          id: 4,
          text: "Sản phẩm mới ra mắt gặp nhiều lỗi kỹ thuật khiến tỷ lệ đổi trả hàng của khách hàng lên tới 12%.",
          answer: "A",
          explanation: "Đây là sự cố chất lượng sản phẩm thực tế đang xảy ra gây tổn thất cho doanh nghiệp (Hiện trạng - A)."
        },
        {
          id: 5,
          text: "Triển khai quy trình kiểm thử chất lượng 3 lớp (QA/QC) độc lập trước khi xuất xưởng hàng hóa.",
          answer: "P",
          explanation: "Đây là giải pháp quy trình kỹ thuật được áp dụng để kiểm soát chất lượng sản phẩm đầu ra (Path - P)."
        }
      ],
      2: [
        {
          id: 6,
          text: "Công ty có lượng tồn kho quá lớn, gây ứ đọng vốn lưu động và tăng chi phí thuê kho bãi.",
          answer: "A",
          explanation: "Đây là điểm nghẽn về mặt quản lý chuỗi cung ứng và dòng tiền ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 7,
          text: "Tối ưu hóa vòng quay tồn kho từ 4 vòng lên 8 vòng/năm, giải phóng 30% dòng tiền bị kẹt.",
          answer: "B",
          explanation: "Đây là chỉ số mục tiêu xuất sắc về hiệu suất sử dụng vốn mong muốn đạt được (Đích đến - B)."
        },
        {
          id: 8,
          text: "Áp dụng phương pháp quản lý hàng tồn kho Just-In-Time (JIT) để giảm tối đa lượng hàng lưu kho dự trữ thừa.",
          answer: "P",
          explanation: "Đây là phương pháp quản lý chuỗi cung ứng cụ thể của Toyota được đưa vào triển khai (Path - P)."
        },
        {
          id: 9,
          text: "Quy trình hành chính rườm rà khiến nhân sự mất trung bình 3 ngày chỉ để phê duyệt một đề xuất mua sắm nhỏ.",
          answer: "A",
          explanation: "Đây là thực trạng chậm chạp và quan liêu trong bộ máy vận hành nội bộ hiện tại (Hiện trạng - A)."
        },
        {
          id: 10,
          text: "Tự động hóa luồng phê duyệt mua sắm thông qua phần mềm Base/E-office để rút ngắn thời gian xuống dưới 2 giờ.",
          answer: "P",
          explanation: "Đây là hành động chuyển đổi số, áp dụng công nghệ để giải quyết nút thắt quy trình (Path - P)."
        },
        {
          id: 11,
          text: "Tất cả các phòng ban phối hợp nhịp nhàng, thông tin truyền tải tức thì mà không cần qua nhiều cuộc họp trung gian.",
          answer: "B",
          explanation: "Đây là trạng thái vận hành lý tưởng, trơn tru mà doanh nghiệp hướng tới ở tương lai (Đích đến - B)."
        },
        {
          id: 12,
          text: "Tỷ lệ khách hàng rời bỏ thương hiệu (Churn Rate) tăng từ 5% lên 15% do dịch vụ chăm sóc khách hàng kém.",
          answer: "A",
          explanation: "Đây là chỉ số cảnh báo nguy hiểm về sự trung thành của khách hàng ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 13,
          text: "Thiết lập đường dây nóng hỗ trợ kỹ thuật 24/7 và cam kết giải quyết khiếu nại của khách hàng trong vòng 4 giờ.",
          answer: "P",
          explanation: "Đây là giải pháp dịch vụ và cam kết chất lượng (SLA) được áp dụng để giữ chân khách hàng (Path - P)."
        },
        {
          id: 14,
          text: "Chỉ số hài lòng của khách hàng (NPS) đạt trên 70 điểm và tỷ lệ mua lại sản phẩm đạt trên 50%.",
          answer: "B",
          explanation: "Đây là đích đến mục tiêu về sự yêu thích thương hiệu mà doanh nghiệp muốn chinh phục (Đích đến - B)."
        },
        {
          id: 15,
          text: "Các nhà quản lý cấp trung thiếu năng lực tự quyết định, mọi việc nhỏ nhặt đều phải xin ý kiến Giám đốc điều hành.",
          answer: "A",
          explanation: "Đây là thực trạng quá tải ở cấp trên và thiếu tự chủ ở cấp dưới (Hiện trạng - A) làm nghẽn bộ máy."
        }
      ],
      3: [
        {
          id: 16,
          text: "Xây dựng ma trận phân quyền RACI để xác định rõ vai trò và quyền hạn ra quyết định của từng cá nhân trong dự án.",
          answer: "P",
          explanation: "Đây là công cụ quản trị cụ thể nhằm phân định rõ quyền hạn ra quyết định (Path - P)."
        },
        {
          id: 17,
          text: "Đội ngũ quản lý cấp trung chủ động ra quyết định trong phạm vi ngân sách được duyệt, giảm 50% thời gian chờ phê duyệt.",
          answer: "B",
          explanation: "Đây là năng lực quản trị phân quyền xuất sắc đạt được ở tương lai (Đích đến - B)."
        },
        {
          id: 18,
          text: "Chính sách nhân sự lỗi thời khiến tỷ lệ nhân tài nghỉ việc đạt mốc kỷ lục 35% trong năm qua.",
          answer: "A",
          explanation: "Đây là khủng hoảng chảy máu chất xám đang xảy ra gây suy yếu năng lực cạnh tranh (Hiện trạng - A)."
        },
        {
          id: 19,
          text: "Tái cấu trúc dải lương và thiết lập chương trình cổ phiếu thưởng ESOP cho nhân sự cốt cán có đóng góp dài hạn.",
          answer: "P",
          explanation: "Đây là giải pháp chính sách nhân sự cụ thể để giữ chân và thu hút nhân tài (Path - P)."
        },
        {
          id: 20,
          text: "Trở thành 'Nơi làm việc tốt nhất ngành' với tỷ lệ gắn kết của nhân viên đạt trên 90%.",
          answer: "B",
          explanation: "Đây là thương hiệu tuyển dụng lý tưởng ở tương lai mà doanh nghiệp muốn xây dựng (Đích đến - B)."
        },
        {
          id: 21,
          text: "Dịch vụ giao hàng thường xuyên bị chậm trễ do khâu điều phối vận chuyển hoàn toàn làm thủ công trên Excel.",
          answer: "A",
          explanation: "Đây là sự lỗi thời về mặt công nghệ quản lý vận hành đang gây hại cho trải nghiệm khách hàng (Hiện trạng - A)."
        },
        {
          id: 22,
          text: "Áp dụng phần mềm tối ưu hóa tuyến đường (Route Optimization) để tự động sắp xếp lịch trình giao nhận hàng.",
          answer: "P",
          explanation: "Đây là hành động áp dụng công cụ công nghệ tự động hóa logistic (Path - P)."
        },
        {
          id: 23,
          text: "98% đơn hàng được giao đúng hẹn trong vòng 2 giờ tại các khu vực nội thành.",
          answer: "B",
          explanation: "Đây là kết quả đầu ra cam kết dịch vụ thành công vượt trội ở tương lai (Đích đến - B)."
        },
        {
          id: 24,
          text: "Doanh nghiệp bị sụt giảm doanh số nghiêm trọng khi đối thủ cạnh tranh tung ra sản phẩm công nghệ mới đột phá.",
          answer: "A",
          explanation: "Đây là sự bị động và yếu kém về năng lực đổi mới sáng tạo trước đối thủ cạnh tranh (Hiện trạng - A)."
        },
        {
          id: 25,
          text: "Thành lập ban Nghiên cứu và Phát triển (R&D) chuyên trách để liên tục cải tiến và thử nghiệm công nghệ mới.",
          answer: "P",
          explanation: "Đây là giải pháp tổ chức, thiết lập nguồn lực để nghiên cứu đổi mới sản phẩm (Path - P)."
        },
        {
          id: 26,
          text: "Doanh nghiệp luôn đi tiên phong, sở hữu ít nhất 3 bằng sáng chế độc quyền bảo hộ công nghệ cốt lõi.",
          answer: "B",
          explanation: "Đây là vị thế dẫn đầu công nghệ vững chắc được bảo hộ ở tương lai (Đích đến - B)."
        },
        {
          id: 27,
          text: "Thông tin bảo mật của dự án bị rò rỉ ra bên ngoài do nhân viên chia sẻ tài khoản làm việc bừa bãi.",
          answer: "A",
          explanation: "Đây là lỗ hổng ý thức bảo mật an toàn thông tin nghiêm trọng ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 28,
          text: "Ban hành quy định an toàn thông tin, yêu cầu xác thực 2 lớp (2FA) và ký cam kết NDA bắt buộc với mọi nhân viên.",
          answer: "P",
          explanation: "Đây là chính sách bảo mật hành chính và kỹ thuật được thiết lập (Path - P)."
        },
        {
          id: 29,
          text: "Hệ thống dữ liệu đạt tiêu chuẩn bảo mật ISO 27001, tuyệt đối không xảy ra sự cố rò rỉ dữ liệu.",
          answer: "B",
          explanation: "Đây là chứng nhận bảo mật và trạng thái an toàn tuyệt đối muốn duy trì ở tương lai (Đích đến - B)."
        },
        {
          id: 30,
          text: "Chiến dịch quảng cáo ngốn ngân sách lớn nhưng không đem lại khách hàng tiềm năng do nhắm sai đối tượng.",
          answer: "A",
          explanation: "Đây là lỗi tối ưu chiến dịch marketing gây lãng phí ngân sách lớn hiện tại (Hiện trạng - A)."
        }
      ]
    }
  },
  family: {
    title: "Gia đình",
    description: "Thấu hiểu các mối quan hệ, kết nối thế hệ và xây dựng tổ ấm hạnh phúc vững chắc.",
    icon: "🏠",
    rounds: {
      1: [
        {
          id: 1,
          text: "Bố mẹ bận rộn cả ngày, con cái chỉ lủi thủi chơi điện thoại dẫn đến sự xa cách thế hệ.",
          answer: "A",
          explanation: "Đây là thực trạng thiếu kết nối và tương tác giữa các thành viên gia đình ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 2,
          text: "Thiết lập quy tắc không sử dụng thiết bị điện tử trong bữa ăn tối để các thành viên tập trung trò chuyện.",
          answer: "P",
          explanation: "Đây là một quy tắc ứng xử cụ thể trong gia đình để cải thiện giao tiếp (Path - P)."
        },
        {
          id: 3,
          text: "Các thành viên trong gia đình luôn thấu hiểu, cởi mở chia sẻ mọi niềm vui nỗi buồn cùng nhau hàng ngày.",
          answer: "B",
          explanation: "Đây là không khí gắn kết lý tưởng mà gia đình muốn hướng tới ở tương lai (Đích đến - B)."
        },
        {
          id: 4,
          text: "Vợ chồng thường xuyên căng thẳng và cãi vã lớn trước mặt con cái vì những bất đồng tài chính nhỏ.",
          answer: "A",
          explanation: "Đây là hành vi bất hòa thực tế đang gây ảnh hưởng xấu tới tâm lý con trẻ hiện tại (Hiện trạng - A)."
        },
        {
          id: 5,
          text: "Áp dụng nguyên tắc dừng đối thoại 5 phút khi cảm xúc dâng cao để tránh những lời nói gây tổn thương nhau.",
          answer: "P",
          explanation: "Đây là kỹ thuật kiềm chế cảm xúc tiêu cực được hai vợ chồng thống nhất áp dụng (Path - P)."
        }
      ],
      2: [
        {
          id: 6,
          text: "Bố mẹ thường xuyên so sánh con với người khác khiến con cảm thấy tự ti và ngày càng khép kín.",
          answer: "A",
          explanation: "Đây là lỗi phương pháp giáo dục phổ biến gây tổn thương tâm lý trẻ ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 7,
          text: "Thay đổi cách khen ngợi bằng cách tập trung công nhận nỗ lực thực tế của con thay vì chỉ nhìn vào điểm số.",
          answer: "P",
          explanation: "Đây là thay đổi về phương pháp và tư duy giáo dục con trẻ (Path - P)."
        },
        {
          id: 8,
          text: "Con cái tự tin chia sẻ những thất bại học đường của mình với bố mẹ mà không sợ bị phán xét.",
          answer: "B",
          explanation: "Đây là mối quan hệ tin cậy tuyệt đối giữa con cái và cha mẹ ở tương lai (Đích đến - B)."
        },
        {
          id: 9,
          text: "Cả gia đình không có hoạt động chung nào trong nhiều tháng, ngày nghỉ ai làm việc nấy.",
          answer: "A",
          explanation: "Đây là trạng thái rời rạc, thiếu thời gian chất lượng bên nhau hiện tại (Hiện trạng - A)."
        },
        {
          id: 10,
          text: "Lên kế hoạch dã ngoại ngoài trời hoặc cùng chơi boardgame gia đình vào chiều Chủ nhật hàng tuần.",
          answer: "P",
          explanation: "Đây là hành động lên lịch trình hoạt động gắn kết cụ thể cho cả nhà (Path - P)."
        },
        {
          id: 11,
          text: "Gia đình sở hữu những kỷ niệm đẹp đẽ, gắn kết tình cảm sâu sắc thông qua các hoạt động trải nghiệm chung.",
          answer: "B",
          explanation: "Đây là sợi dây tình cảm khăng khít lâu dài được bồi đắp ở tương lai (Đích đến - B)."
        },
        {
          id: 12,
          text: "Mẹ chồng và nàng dâu thường xuyên xảy ra hiểu lầm do thói quen suy đoán thay vì trò chuyện trực tiếp.",
          answer: "A",
          explanation: "Đây là nút thắt giao tiếp trong mối quan hệ gia đình nhiều thế hệ hiện tại (Hiện trạng - A)."
        },
        {
          id: 13,
          text: "Tổ chức một buổi trò chuyện nhỏ hàng tháng để các thành viên thẳng thắn bày tỏ mong muốn trên tinh thần xây dựng.",
          answer: "P",
          explanation: "Đây là giải pháp thiết lập không gian đối thoại định kỳ để giải tỏa hiểu lầm (Path - P)."
        },
        {
          id: 14,
          text: "Mối quan hệ mẹ chồng nàng dâu hòa thuận, yêu thương và tôn trọng lối sống riêng của nhau.",
          answer: "B",
          explanation: "Đây là trạng thái hòa hợp lý tưởng trong gia đình đa thế hệ ở tương lai (Đích đến - B)."
        },
        {
          id: 15,
          text: "Bố mẹ áp đặt con học ngành kinh tế theo ý mình mà bỏ qua đam mê hội họa và sở trường thực tế của con.",
          answer: "A",
          explanation: "Đây là tư duy áp đặt, thiếu tôn trọng quyền tự quyết của con ở hiện tại (Hiện trạng - A)."
        }
      ],
      3: [
        {
          id: 16,
          text: "Đồng hành cùng con tham gia các buổi tham vấn hướng nghiệp và lắng nghe phân tích từ chuyên gia giáo dục.",
          answer: "P",
          explanation: "Đây là giải pháp đồng hành khoa học giúp con lựa chọn tương lai (Path - P)."
        },
        {
          id: 17,
          text: "Con cái tự chủ lựa chọn ngành học phù hợp năng lực và tự chịu trách nhiệm 100% cho quyết định của mình.",
          answer: "B",
          explanation: "Đây là sự trưởng thành và độc lập của con cái mà bố mẹ mong muốn (Đích đến - B)."
        },
        {
          id: 18,
          text: "Ông bà nuông chiều cháu thái quá, thường xuyên can thiệp sâu khi bố mẹ đang dạy dỗ khiến trẻ khó bảo.",
          answer: "A",
          explanation: "Đây là mâu thuẫn phương pháp giáo dục giữa các thế hệ trong gia đình hiện tại (Hiện trạng - A)."
        },
        {
          id: 19,
          text: "Thống nhất bộ quy tắc nuôi dạy trẻ chung giữa ông bà và bố mẹ, phân định rõ giới hạn can thiệp.",
          answer: "P",
          explanation: "Đây là phương pháp đối thoại thống nhất nguyên tắc giáo dục trẻ (Path - P)."
        },
        {
          id: 20,
          text: "Trẻ hình thành tính tự lập, lễ phép và nhất quán trong hành vi ứng xử với cả ông bà và cha mẹ.",
          answer: "B",
          explanation: "Đây là kết quả giáo dục đồng bộ, tạo nên đứa trẻ ngoan ngoãn ở tương lai (Đích đến - B)."
        },
        {
          id: 21,
          text: "Vợ chồng trẻ thường xuyên stress do toàn bộ việc nhà và chăm con đổ dồn lên vai người vợ sau giờ làm việc.",
          answer: "A",
          explanation: "Đây là sự bất bình đẳng trong chia sẻ trách nhiệm gia đình gây rạn nứt tình cảm hiện tại (Hiện trạng - A)."
        },
        {
          id: 22,
          text: "Phân chia cụ thể bảng công việc nhà (Cleaning Schedule) và phân công lịch đón con luân phiên giữa hai vợ chồng.",
          answer: "P",
          explanation: "Đây là giải pháp phân chia trách nhiệm cụ thể rõ ràng bằng văn bản/bảng biểu (Path - P)."
        },
        {
          id: 23,
          text: "Gia đình ngăn nắp, vợ chồng vui vẻ đồng hành và san sẻ gánh nặng việc nhà một cách công bằng.",
          answer: "B",
          explanation: "Đây là sự đồng lòng bền chặt của tổ ấm hạnh phúc ở tương lai (Đích đến - B)."
        },
        {
          id: 24,
          text: "Con cái nghiện xem tivi, thường xuyên ăn vạ khóc lóc mỗi khi bị bố mẹ yêu cầu tắt máy.",
          answer: "A",
          explanation: "Đây là thực trạng nghiện thiết bị số và thiếu kỷ luật tự giác của trẻ hiện tại (Hiện trạng - A)."
        },
        {
          id: 25,
          text: "Áp dụng quy tắc giới hạn thời gian xem tivi tối đa 45 phút/ngày và thưởng điểm đổi quà khi tự giác tắt máy.",
          answer: "P",
          explanation: "Đây là phương pháp thiết lập kỷ luật tích cực thông qua game hóa hành vi (Path - P)."
        },
        {
          id: 26,
          text: "Trẻ tự giác cất dọn đồ chơi và chủ động tắt tivi khi hết giờ mà không cần bố mẹ phải nhắc nhở.",
          answer: "B",
          explanation: "Đây là thói quen tự giác kỷ luật tuyệt vời được hình thành ở tương lai (Đích đến - B)."
        },
        {
          id: 27,
          text: "Cặp đôi sắp cưới cảm thấy lo sợ khủng hoảng hôn nhân do chưa hiểu rõ tính cách và quan điểm sống của nhau.",
          answer: "A",
          explanation: "Đây là trạng thái hoang mang tâm lý trước ngưỡng cửa hôn nhân hiện tại (Hiện trạng - A)."
        },
        {
          id: 28,
          text: "Tham gia khóa học tiền hôn nhân và cùng nhau trả lời bộ câu hỏi chuẩn bị về tài chính, con cái.",
          answer: "P",
          explanation: "Đây là hành động chủ động chuẩn bị kiến thức và sự đồng thuận trước khi kết hôn (Path - P)."
        },
        {
          id: 29,
          text: "Hai vợ chồng bước vào đời sống hôn nhân với sự tự tin, thấu hiểu tâm lý và có kế hoạch cuộc sống rõ ràng.",
          answer: "B",
          explanation: "Đây là sự khởi đầu hôn nhân vững chắc, hạnh phúc lâu dài ở tương lai (Đích đến - B)."
        },
        {
          id: 30,
          text: "Các thành viên trong gia đình chi tiêu mua sắm lãng phí, không có khoản tích lũy phòng khi ốm đau đột xuất.",
          answer: "A",
          explanation: "Đây là thực trạng quản lý tài chính gia đình yếu kém, tiềm ẩn rủi ro lớn (Hiện trạng - A)."
        }
      ]
    }
  },
  competency: {
    title: "Năng lực",
    description: "Nâng cao năng lực bản thân, quản lý thời gian và phát triển kỹ năng chuyên môn vượt trội.",
    icon: "⚡",
    rounds: {
      1: [
        {
          id: 1,
          text: "Làm việc theo bản năng, không có kế hoạch ngày dẫn đến việc luôn bị quá tải và quên việc.",
          answer: "A",
          explanation: "Đây là thói quen làm việc thiếu khoa học, phản ánh thực trạng năng suất kém ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 2,
          text: "Dành 15 phút mỗi tối viết danh sách 3 việc quan trọng nhất cần hoàn thành vào ngày mai.",
          answer: "P",
          explanation: "Đây là hành động lập kế hoạch và thiết lập thứ tự ưu tiên (Ivy Lee Method) cụ thể (Path - P)."
        },
        {
          id: 3,
          text: "Bắt đầu ngày mới đầy năng lượng, hoàn thành mục tiêu công việc đúng hạn và không bao giờ trôi việc.",
          answer: "B",
          explanation: "Đây là trạng thái làm việc hiệu suất cao lý tưởng ở tương lai mà cá nhân mong muốn (Đích đến - B)."
        },
        {
          id: 4,
          text: "Nhân viên cảm thấy sợ hãi khi phải đứng thuyết trình trước đám đông hoặc trình bày ý tưởng với sếp.",
          answer: "A",
          explanation: "Đây là nỗi sợ giao tiếp, thiếu kỹ năng nói trước công chúng ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 5,
          text: "Đăng ký khóa học thuyết trình công việc và thực hành luyện tập nói trước gương 10 phút mỗi ngày.",
          answer: "P",
          explanation: "Đây là hành động cụ thể để rèn luyện kỹ năng thông qua học tập và thực hành (Path - P)."
        }
      ],
      2: [
        {
          id: 6,
          text: "Nhân viên thiếu chủ động, chỉ làm đúng những gì được giao và luôn thụ động chờ đợi chỉ thị từ cấp trên.",
          answer: "A",
          explanation: "Đây là thực trạng thiếu tư duy chủ sở hữu và thụ động trong công việc hiện tại (Hiện trạng - A)."
        },
        {
          id: 7,
          text: "Xây dựng cơ chế khuyến khích đề xuất sáng kiến mới và giao quyền tự chủ cho nhân sự trong dự án nhỏ.",
          answer: "P",
          explanation: "Đây là giải pháp cơ chế quản lý nhằm kích hoạt sự chủ động của nhân sự (Path - P)."
        },
        {
          id: 8,
          text: "Đội ngũ nhân viên tự tin, chủ động tìm giải pháp đề xuất thay vì chỉ mang vấn đề lên hỏi sếp.",
          answer: "B",
          explanation: "Đây là chân dung đội ngũ nhân lực chủ động, tự lực xuất sắc ở tương lai (Đích đến - B)."
        },
        {
          id: 9,
          text: "Đọc sách và đi học rất nhiều khóa học nhưng không nhớ được kiến thức và không áp dụng được vào thực tế.",
          answer: "A",
          explanation: "Đây là tình trạng học vẹt, thiếu tính ứng dụng thực hành ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 10,
          text: "Áp dụng phương pháp ghi chú Cornell và viết ngay tóm tắt hành động ứng dụng sau khi học xong.",
          answer: "P",
          explanation: "Đây là công cụ ghi nhớ chủ động và phương pháp chuyển hóa tri thức thành hành động (Path - P)."
        },
        {
          id: 11,
          text: "Chuyển hóa thành công ít nhất 30% kiến thức đã học thành các cải tiến cụ thể trong công việc thực tế.",
          answer: "B",
          explanation: "Đây là chỉ số đo lường hiệu quả học tập thực chất hướng tới ở tương lai (Đích đến - B)."
        },
        {
          id: 12,
          text: "Liên tục bị mất tập trung do tiếng thông báo mạng xã hội xuất hiện liên tục khi đang làm báo cáo quan trọng.",
          answer: "A",
          explanation: "Đây là sự phân tán tập trung do kích thích công nghệ ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 13,
          text: "Sử dụng các ứng dụng chặn web gây xao nhãng và cất điện thoại ngoài tầm mắt trong giờ làm việc tập trung.",
          answer: "P",
          explanation: "Đây là giải pháp thiết lập môi trường làm việc tập trung không xao nhãng (Path - P)."
        },
        {
          id: 14,
          text: "Làm việc tập trung sâu (Deep Work) liên tục trong 2 giờ, hoàn thành công việc nhanh gấp đôi thông thường.",
          answer: "B",
          explanation: "Đây là trạng thái làm việc năng suất đỉnh cao mà cá nhân muốn duy trì (Đích đến - B)."
        },
        {
          id: 15,
          text: "Năng lực ngoại ngữ yếu kém khiến bạn bỏ lỡ các cơ hội thăng tiến lên vị trí quản lý khu vực.",
          answer: "A",
          explanation: "Đây là rào cản kỹ năng ngôn ngữ cản trở sự nghiệp ở hiện tại (Hiện trạng - A)."
        }
      ],
      3: [
        {
          id: 16,
          text: "Học ngoại ngữ qua phương pháp lặp lại ngắt quãng (Spaced Repetition) 30 phút mỗi ngày trên ứng dụng di động.",
          answer: "P",
          explanation: "Đây là phương pháp học tập khoa học, kỷ luật hàng ngày để bồi đắp kỹ năng (Path - P)."
        },
        {
          id: 17,
          text: "Đạt trình độ ngoại ngữ lưu loát, tự tin đàm phán trực tiếp với các đối tác nước ngoài.",
          answer: "B",
          explanation: "Đây là mục tiêu năng lực ngoại ngữ thành thạo mong muốn đạt được (Đích đến - B)."
        },
        {
          id: 18,
          text: "Người quản lý thường ôm đồm công việc do không tin tưởng giao quyền cho cấp dưới, dẫn đến kiệt sức.",
          answer: "A",
          explanation: "Đây là lỗi kỹ năng quản trị ủy quyền yếu kém gây quá tải hệ thống ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 19,
          text: "Áp dụng quy trình giao việc 5 bước làm rõ mục tiêu, tiêu chuẩn đánh giá và thời hạn hoàn thành.",
          answer: "P",
          explanation: "Đây là quy trình giao việc khoa học được đưa vào áp dụng thực tế (Path - P)."
        },
        {
          id: 20,
          text: "Giải phóng 40% thời gian của người quản lý để tập trung hoàn toàn vào hoạch định chiến lược dài hạn.",
          answer: "B",
          explanation: "Đây là trạng thái giải phóng quản trị lý tưởng cần đạt được ở tương lai (Đích đến - B)."
        },
        {
          id: 21,
          text: "Nhân sự mới loay hoay mất nhiều tuần vẫn chưa bắt nhịp được với công việc do thiếu tài liệu quy trình hướng dẫn.",
          answer: "A",
          explanation: "Đây là lỗ hổng trong khâu đào tạo hội nhập nhân sự mới hiện tại (Hiện trạng - A)."
        },
        {
          id: 22,
          text: "Xây dựng cổng thông tin tri thức nội bộ chứa đầy đủ quy trình thao tác chuẩn (SOP) cho mọi vị trí.",
          answer: "P",
          explanation: "Đây là giải pháp xây dựng hệ thống quản trị tri thức tổ chức (Path - P)."
        },
        {
          id: 23,
          text: "Nhân sự mới tự tin độc lập làm chủ công việc và đạt năng suất tiêu chuẩn ngay trong tuần đầu nhận việc.",
          answer: "B",
          explanation: "Đây là mục tiêu rút ngắn chu kỳ thử việc thành công mong muốn ở tương lai (Đích đến - B)."
        },
        {
          id: 24,
          text: "Quyết định sai lầm do dựa vào cảm xúc chủ quan nhất thời thay vì phân tích các số liệu khách quan.",
          answer: "A",
          explanation: "Đây là thực trạng tư duy ra quyết định thiếu căn cứ khoa học ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 25,
          text: "Sử dụng mô hình cây quyết định (Decision Tree) và lập bảng so sánh trọng số điểm trước khi ra quyết định lớn.",
          answer: "P",
          explanation: "Đây là công cụ tư duy phân tích được đưa vào quy trình ra quyết định (Path - P)."
        },
        {
          id: 26,
          text: "Đưa ra các quyết định sáng suốt, có cơ sở lập luận chặt chẽ và giảm tỷ lệ sai sót xuống dưới 5%.",
          answer: "B",
          explanation: "Đây là năng lực ra quyết định chính xác vượt trội hướng tới ở tương lai (Đích đến - B)."
        },
        {
          id: 27,
          text: "Bế tắc không biết cách viết một bài viết quảng bá sản phẩm sao cho thu hút dù sản phẩm rất tốt.",
          answer: "A",
          explanation: "Đây là sự thiếu hụt kỹ năng viết nội dung bán hàng ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 28,
          text: "Áp dụng công thức viết bài AIDA (Attention - Interest - Desire - Action) để cấu trúc lại thông điệp.",
          answer: "P",
          explanation: "Đây là khung sườn viết bài kinh điển (AIDA) được áp dụng làm giải pháp (Path - P)."
        },
        {
          id: 29,
          text: "Bài viết thu hút lượng tương tác lớn và tỷ lệ khách hàng đăng ký mua sản phẩm tăng 25%.",
          answer: "B",
          explanation: "Đây là đích đến mục tiêu chuyển đổi của chiến dịch viết bài ở tương lai (Đích đến - B)."
        },
        {
          id: 30,
          text: "Thường xuyên quên tên và thông tin cơ bản của đối tác quan trọng sau các buổi gặp mặt giao lưu.",
          answer: "A",
          explanation: "Đây là điểm yếu về mặt giao tiếp xã hội và ghi nhớ thông tin ở hiện tại (Hiện trạng - A)."
        }
      ]
    }
  },
  finance: {
    title: "Tài chính",
    description: "Quản trị dòng tiền cá nhân, đầu tư thông minh và hướng tới tự do tài chính.",
    icon: "💵",
    rounds: {
      1: [
        {
          id: 1,
          text: "Không theo dõi chi tiêu nên cuối tháng luôn rơi vào tình trạng cháy túi mà không biết tiền đi đâu.",
          answer: "A",
          explanation: "Đây là thói quen quản lý tài chính mù mờ, gây thâm hụt dòng tiền cá nhân ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 2,
          text: "Sử dụng ứng dụng quản lý chi tiêu trên điện thoại để ghi chép lại mọi giao dịch phát sinh hàng ngày.",
          answer: "P",
          explanation: "Đây là hành động cụ thể sử dụng công cụ để kiểm soát thói quen chi tiêu (Path - P)."
        },
        {
          id: 3,
          text: "Kiểm soát dòng tiền cá nhân chặt chẽ, luôn dư ra ít nhất 15% thu nhập hàng tháng để tích lũy tài sản.",
          answer: "B",
          explanation: "Đây là đích đến trạng thái dòng tiền dương bền vững mong muốn đạt được ở tương lai (Đích đến - B)."
        },
        {
          id: 4,
          text: "Sở hữu khoản nợ tín dụng lãi suất cao lên tới 50 triệu đồng và chỉ đủ khả năng thanh toán mức tối thiểu.",
          answer: "A",
          explanation: "Đây là bẫy nợ xấu, phản ánh khó khăn áp lực tài chính nghiêm trọng ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 5,
          text: "Áp dụng phương pháp trả nợ quả tuyết (Debt Snowball) - tập trung trả dứt điểm khoản nợ nhỏ nhất trước.",
          answer: "P",
          explanation: "Đây là chiến lược trả nợ khoa học nổi tiếng của Dave Ramsey được áp dụng (Path - P)."
        }
      ],
      2: [
        {
          id: 6,
          text: "Để toàn bộ tiền nhàn rỗi trong tài khoản thanh toán không kỳ hạn với lãi suất cực thấp dưới 0.5%/năm.",
          answer: "A",
          explanation: "Đây là sự lãng phí cơ hội sinh lời của tiền nhàn rỗi ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 7,
          text: "Mở tài khoản tiết kiệm trực tuyến kỳ hạn 6 tháng ngay trên ứng dụng ngân hàng khi nhận lương.",
          answer: "P",
          explanation: "Đây là hành động tối ưu hóa lợi nhuận tiền gửi đơn giản, nhanh chóng (Path - P)."
        },
        {
          id: 8,
          text: "Tối ưu hóa lợi nhuận từ tiền nhàn rỗi, tạo thêm nguồn thu nhập thụ động nhỏ từ lãi suất tiết kiệm.",
          answer: "B",
          explanation: "Đây là kết quả đầu ra dòng tiền được tối ưu sinh lời tốt hơn ở tương lai (Đích đến - B)."
        },
        {
          id: 9,
          text: "Biến cố sức khỏe đột xuất xảy ra khiến bạn phải đi vay mượn khẩn cấp do hoàn toàn không có tiền dự phòng.",
          answer: "A",
          explanation: "Đây là sự mong manh về mặt tài chính trước các biến cố rủi ro cuộc sống ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 10,
          text: "Thiết lập quỹ dự phòng khẩn cấp bằng cách gửi tiết kiệm tích lũy tương đương 6 tháng chi phí sinh hoạt.",
          answer: "P",
          explanation: "Đây là hành động xây dựng tấm lá chắn tài chính vững chắc trước rủi ro (Path - P)."
        },
        {
          id: 11,
          text: "Tự tin đối phó trước các biến cố tài chính đột xuất mà không ảnh hưởng đến sinh hoạt thông thường.",
          answer: "B",
          explanation: "Đây là trạng thái an tâm tài chính bền vững đạt được ở tương lai (Đích đến - B)."
        },
        {
          id: 12,
          text: "Thu nhập tăng lên nhưng chi tiêu cũng tăng theo tương ứng khiến bạn vẫn không tích lũy được đồng nào.",
          answer: "A",
          explanation: "Đây là cái bẫy 'Lạm phát lối sống' (Lifestyle Inflation) phổ biến khiến tích lũy dậm chân tại chỗ (Hiện trạng - A)."
        },
        {
          id: 13,
          text: "Thực hiện nguyên tắc chi tiêu 50/30/20, tự động trích 20% thu nhập cho quỹ đầu tư ngay khi nhận lương.",
          answer: "P",
          explanation: "Đây là nguyên tắc phân bổ thu nhập tự động để ép buộc tích lũy (Path - P)."
        },
        {
          id: 14,
          text: "Tích lũy tài sản đều đặn mỗi tháng, thoát khỏi cái bẫy lạm phát lối sống để tiến gần đến tự do tài chính.",
          answer: "B",
          explanation: "Đây là trạng thái tự do tài chính gia tăng tài sản mong ước ở tương lai (Đích đến - B)."
        },
        {
          id: 15,
          text: "Đầu tư theo lời khuyên đám đông trên mạng xã hội dẫn đến thua lỗ mất trắng 50% vốn liếng.",
          answer: "A",
          explanation: "Đây là hành vi đầu tư theo cảm xúc, thiếu kiến thức gây thất thoát tài sản hiện tại (Hiện trạng - A)."
        }
      ],
      3: [
        {
          id: 16,
          text: "Học kiến thức đầu tư cơ bản và chỉ thực hiện giải ngân tiền vào các quỹ chỉ số ETF uy tín định kỳ hàng tháng.",
          answer: "P",
          explanation: "Đây là chiến lược tích lũy đầu tư chỉ số dài hạn kỷ luật được áp dụng (Path - P)."
        },
        {
          id: 17,
          text: "Sở hữu danh mục đầu tư tăng trưởng bền vững 10-12%/năm trong dài hạn với rủi ro được kiểm soát.",
          answer: "B",
          explanation: "Đây là tài sản tích lũy đầu tư sinh lời đều đặn ở tương lai (Đích đến - B)."
        },
        {
          id: 18,
          text: "Chỉ phụ thuộc duy nhất vào một nguồn thu nhập từ lương, dễ rơi vào khủng hoảng nếu công ty cắt giảm nhân sự.",
          answer: "A",
          explanation: "Đây là sự rủi ro cực lớn do đơn độc nguồn thu nhập ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 19,
          text: "Phát triển thêm kỹ năng viết lách tự do hoặc nhận dự án ngoài giờ để tạo nguồn thu nhập thứ hai.",
          answer: "P",
          explanation: "Đây là hành động đa dạng hóa nguồn thu nhập dựa trên năng lực bản thân (Path - P)."
        },
        {
          id: 20,
          text: "Sở hữu 3 nguồn thu nhập độc lập giúp đảm bảo an toàn tài chính vững chắc trước mọi biến động việc làm.",
          answer: "B",
          explanation: "Đây là cơ cấu thu nhập đa dạng, an toàn tuyệt đối hướng tới ở tương lai (Đích đến - B)."
        },
        {
          id: 21,
          text: "Mua gói bảo hiểm nhân thọ quá lớn vượt quá 20% tổng thu nhập hàng năm, gây áp lực đóng phí đè nặng.",
          answer: "A",
          explanation: "Đây là lỗi cơ cấu phân bổ ngân sách bảo hiểm sai lầm gây áp lực tài chính hiện tại (Hiện trạng - A)."
        },
        {
          id: 22,
          text: "Hoạch định lại ngân sách, giới hạn mức phí đóng bảo hiểm tối đa bằng 8-10% thu nhập năm.",
          answer: "P",
          explanation: "Đây là giải pháp điều chỉnh tái cơ cấu chi phí bảo hiểm hợp lý (Path - P)."
        },
        {
          id: 23,
          text: "Bảo vệ tài chính gia đình trước rủi ro sức khỏe với chi phí bảo hiểm tối ưu, dòng tiền hàng năm ổn định.",
          answer: "B",
          explanation: "Đây là giải pháp bảo vệ rủi ro thông minh, không gây áp lực tài chính ở tương lai (Đích đến - B)."
        },
        {
          id: 24,
          text: "Mua sắm ngẫu hứng theo cảm xúc các món đồ công nghệ đắt tiền mỗi khi lướt mạng xã hội.",
          answer: "A",
          explanation: "Đây là thói quen chi tiêu bốc đồng gây thất thoát ngân sách nghiêm trọng hiện tại (Hiện trạng - A)."
        },
        {
          id: 25,
          text: "Áp dụng quy tắc trì hoãn 48 giờ trước khi đưa ra quyết định mua bất kỳ món đồ không thiết yếu nào.",
          answer: "P",
          explanation: "Đây là bộ lọc kiểm soát cảm xúc mua sắm được đưa vào áp dụng (Path - P)."
        },
        {
          id: 26,
          text: "Loại bỏ hoàn toàn hành vi mua sắm bốc đồng, tiết kiệm hàng triệu đồng từ các khoản chi không cần thiết.",
          answer: "B",
          explanation: "Đây là thói quen chi tiêu thông thái đạt được ở tương lai giúp gia tăng tích lũy (Đích đến - B)."
        },
        {
          id: 27,
          text: "Cha mẹ lớn tuổi không có bảo hiểm y tế khiến bạn luôn lo sợ gánh nặng chi phí viện phí lớn sau này.",
          answer: "A",
          explanation: "Đây là rủi ro tài chính gia đình tiềm ẩn chưa được xử lý ở hiện tại (Hiện trạng - A)."
        },
        {
          id: 28,
          text: "Mua gói bảo hiểm sức khỏe tự nguyện cho bố mẹ để chuyển giao rủi ro tài chính sang công ty bảo hiểm.",
          answer: "P",
          explanation: "Đây là giải pháp tài chính bảo vệ gia đình thông qua bảo hiểm (Path - P)."
        },
        {
          id: 29,
          text: "Bố mẹ được chăm sóc sức khỏe chất lượng tốt, tài chính gia đình hoàn toàn chủ động trước biến cố bệnh tật.",
          answer: "B",
          explanation: "Đây là sự an tâm tuyệt đối về sức khỏe và tài chính gia đình ở tương lai (Đích đến - B)."
        },
        {
          id: 30,
          text: "Kế hoạch mua nhà trả góp thất bại do không tính toán kỹ biên độ lãi suất thả nổi của ngân hàng.",
          answer: "A",
          explanation: "Đây là sự thiếu hiểu biết về tài chính vay nợ dẫn đến nguy cơ ngộp nợ ngân hàng hiện tại (Hiện trạng - A)."
        }
      ]
    }
  }
};

// Nếu chạy trong môi trường Node.js (để test hoặc build), hỗ trợ export.
if (typeof module !== "undefined" && module.exports) {
  module.exports = QUIZ_DATA;
}
