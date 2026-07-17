// Cơ sở dữ liệu câu hỏi của ứng dụng ABP Quiz Game
// Bao gồm đầy đủ 5 Tình huống, mỗi tình huống có 30 câu hỏi thực chiến (Tổng 150 câu hỏi)
// Được biên soạn lại hoàn toàn để nâng cao chất lượng nội dung và chiều sâu giải thích.
// Phân chia theo cấu trúc 3 Rounds độ khó tăng dần: Round 1 (5 câu), Round 2 (10 câu), Round 3 (15 câu)

const QUIZ_DATA = {
  sales: {
    title: "Bán hàng",
    description: "Rèn luyện kỹ năng phân loại lỗi thường gặp, mục tiêu bán hàng và giải pháp chốt đơn hiệu quả.",
    icon: "🛍️",
    rounds: {
      1: [
        {
          id: 1,
          text: "Nhân viên bán hàng thường xuyên bỏ qua các phản đối về giá của khách hàng vì không biết cách trả lời, dẫn đến mất 30% giao dịch tiềm năng.",
          answer: "A",
          explanation: "Đây là nguyên nhân gốc rễ (Cái hố - A) từ việc thiếu năng lực xử lý từ chối. Điều doanh nghiệp thực sự mong muốn là đội ngũ bán hàng tự tin giải quyết phản đối. Đây là hiện trạng yếu kém của nhân sự chứ không phải mục tiêu."
        },
        {
          id: 2,
          text: "Tỷ lệ chốt hợp đồng thành công đạt 25% ổn định, khách hàng vui vẻ thanh toán đầy đủ và cảm ơn vì đã giúp họ giải quyết vấn đề.",
          answer: "B",
          explanation: "Đây là kết quả lý tưởng cuối cùng (Đích đến - B) mà doanh nghiệp mong muốn đạt được. Không có hành động hay công cụ cụ thể nào được mô tả ở đây, chỉ có trạng thái thành công bền vững."
        },
        {
          id: 3,
          text: "Xây dựng kịch bản xử lý từ chối giá cao dựa trên mô hình giá trị gia tăng để đào tạo cho toàn bộ nhân viên.",
          answer: "P",
          explanation: "Việc viết kịch bản và đào tạo chỉ là công cụ hành động (Path - P) để đạt được mục tiêu. Nó không phải là kết quả cuối cùng mà chỉ là phương tiện để nâng cao năng lực cho đội ngũ."
        },
        {
          id: 4,
          text: "Phòng kinh doanh nhận thấy số lượng cuộc gọi chào hàng giảm mạnh do danh sách số điện thoại khách hàng bị sai lệch nhiều.",
          answer: "A",
          explanation: "Đây là lỗi hệ thống về mặt dữ liệu đầu vào (Cái hố - A). Nó phản ánh nguyên nhân thực tế gây ra sự sụt giảm hiệu suất gọi điện, cần phải giải quyết để khơi thông phễu bán hàng."
        },
        {
          id: 5,
          text: "Triển khai phần mềm tổng đài thông minh tự động lọc số thuê bao không liên lạc được trước khi chuyển cho nhân viên gọi.",
          answer: "P",
          explanation: "Việc cài đặt phần mềm tổng đài thông minh chỉ là một công cụ công nghệ (Path - P) để tối ưu phễu kết nối. Đây là phương tiện hành động để giải quyết lỗi dữ liệu, không phải là cái đích rốt ráo về doanh thu."
        }
      ],
      2: [
        {
          id: 6,
          text: "Tăng chỉ số hài lòng của khách hàng (CSAT) lên 90% sau cuộc gọi tư vấn.",
          answer: "B",
          explanation: "Đây là mục tiêu đo lường kết quả trải nghiệm (Đích đến - B). Nhiều người nhầm lẫn đây là hành động, nhưng thực chất chỉ số 90% là trạng thái mong muốn đạt được, hành động thực hiện (P) phải là cải thiện chất lượng cuộc gọi."
        },
        {
          id: 7,
          text: "Huấn luyện nhân viên bán hàng cách đặt câu hỏi gợi mở nhu cầu thay vì thao thao bất tuyệt nói về tính năng.",
          answer: "P",
          explanation: "Đây là hành động đào tạo kỹ năng (Path - P). Đích đến (B) là nhân viên thấu hiểu nỗi đau của khách hàng để tư vấn đúng giải pháp. Đào tạo chỉ là con đường giúp thay đổi hành vi nhân sự."
        },
        {
          id: 8,
          text: "Nhân viên bán hàng thường xuyên bị khách hàng cúp máy ngay trong 5 giây đầu tiên của cuộc gọi telesales.",
          answer: "A",
          explanation: "Đây là cái hố hành vi tiếp cận (Hiện trạng - A). Triệu chứng bề mặt là tỷ lệ kết nối thấp, nhưng cái hố thực sự là kịch bản mở đầu thiếu thu hút và gây phiền hà cho khách hàng."
        },
        {
          id: 9,
          text: "Thiết lập mục tiêu doanh số tháng này tăng 20% cho mỗi nhân viên.",
          answer: "P",
          explanation: "Từ 'Mục tiêu' dễ khiến nhầm thành B. Nhưng 'thiết lập mục tiêu' là một hành động quản trị (Path - P) để định hướng hành vi. Con số doanh số tăng thực tế đạt được mới là Đích đến (B). Việc thiết lập mục tiêu chỉ là bước đệm phương pháp."
        },
        {
          id: 10,
          text: "Khách hàng tin tưởng tuyệt đối vào thương hiệu, coi nhân viên tư vấn như một người bạn đồng hành giải quyết vấn đề.",
          answer: "B",
          explanation: "Đây là trạng thái quan hệ lý tưởng (Đích đến - B) mà khách hàng và doanh nghiệp thực sự mong muốn. Không có công cụ hay hành động cụ thể nào ở đây, chỉ có cái đích của sự tin cậy lâu dài."
        },
        {
          id: 11,
          text: "Đưa toàn bộ quy trình chăm sóc khách hàng sau bán lên phần mềm CRM để kiểm soát lịch gọi của nhân viên.",
          answer: "P",
          explanation: "Nhiều người nghĩ phần mềm CRM là đích đến. Nhưng CRM chỉ là một công cụ kỹ thuật (Path - P) để giám sát và hỗ trợ hành động. Đích đến thực sự (B) là khách hàng quay lại mua tiếp nhờ dịch vụ chăm sóc hoàn hảo."
        },
        {
          id: 12,
          text: "Nhân viên hứa hẹn phóng đại về tính năng sản phẩm nhằm cố gắng chốt đơn nhanh, dẫn đến khách hàng đòi trả tiền và khiếu nại sau khi nhận hàng.",
          answer: "A",
          explanation: "Đây là cái hố tư duy ngắn hạn trong bán hàng (Hiện trạng - A). Nó là nguyên nhân gốc rễ gây ra khủng hoảng niềm tin và tỷ lệ hoàn hàng cao sau đó, phản ánh lỗ hổng trong đào tạo đạo đức bán hàng."
        },
        {
          id: 13,
          text: "Ban hành chính sách thưởng nóng 500k cho mỗi nhân viên chốt được hợp đồng giá trị trên 50 triệu ngay trong ngày.",
          answer: "P",
          explanation: "Chính sách thưởng nóng chỉ là công cụ tạo động lực tạm thời (Path - P) nhằm thúc đẩy doanh số ngắn hạn. Nó là hành động quản lý để kích thích hành vi, không phải là kết quả phát triển bền vững của đội ngũ."
        },
        {
          id: 14,
          text: "Khách hàng cũ liên tục giới thiệu khách hàng mới cho doanh nghiệp mà không đòi hỏi bất kỳ hoa hồng nào.",
          answer: "B",
          explanation: "Đây là trạng thái thành công đỉnh cao của bán hàng (Đích đến - B), khi sản phẩm và dịch vụ vượt trội đến mức khách hàng tự nguyện làm đại sứ thương hiệu cho bạn. Đây là cái đích rốt ráo về niềm tin."
        },
        {
          id: 15,
          text: "Nhân viên bán hàng thường xuyên bỏ quên không gọi lại chăm sóc các khách hàng đã từng từ chối mua sản phẩm trong quá khứ.",
          answer: "A",
          explanation: "Đây là cái hố vận hành và thái độ làm việc của nhân sự (Hiện trạng - A) dẫn đến việc lãng phí một tệp dữ liệu khách hàng tiềm năng lớn và làm giảm hiệu quả khai thác tài nguyên."
        }
      ],
      3: [
        {
          id: 16,
          text: "Áp dụng biểu mẫu phân tích chân dung khách hàng mục tiêu để lọc ra 20% nhóm khách hàng mang lại 80% doanh thu.",
          answer: "P",
          explanation: "Mô tả một quy luật kinh doanh (80/20) dễ khiến nhầm thành mục tiêu B. Tuy nhiên, việc 'áp dụng biểu mẫu' là một hành động phân tích (Path - P). Mục tiêu thực tế (B) là tối ưu hóa lợi nhuận và tập trung nguồn lực phục vụ đúng tệp khách giá trị."
        },
        {
          id: 17,
          text: "Doanh số bán hàng giảm 30% liên tục trong 3 tháng qua.",
          answer: "A",
          explanation: "Đây chỉ là Triệu chứng bề mặt (Symptom) phản ánh kết quả kém. Nhưng trong phân tích ABP, ta xếp nó vào nhóm Hiện trạng (Cái hố - A) vì đây là điểm xuất phát tiêu cực cần phải giải quyết triệt để. Cái hố thực sự đằng sau có thể là do sản phẩm lỗi thời."
        },
        {
          id: 18,
          text: "Khách hàng cảm thấy hoàn toàn yên tâm khi sử dụng sản phẩm vì biết rằng có đội ngũ kỹ thuật cam kết hỗ trợ ngay lập tức nếu có sự cố.",
          answer: "B",
          explanation: "Đây là trạng thái tâm lý an tâm (Đích đến - B) của khách hàng - đích đến cao nhất của dịch vụ bảo hành. Đây là điều khách hàng thực sự mong muốn cảm nhận, không phải bản thân gói dịch vụ hay hành động bảo trì."
        },
        {
          id: 19,
          text: "Tổ chức các buổi huấn luyện kỹ năng lắng nghe chủ động (Active Listening) cho bộ phận chăm sóc khách hàng.",
          answer: "P",
          explanation: "Việc tổ chức huấn luyện chỉ là hành động xây dựng năng lực (Path - P). Nó là con đường đi, không phải cái đích. Cái đích (B) là nhân viên thấu cảm và giải quyết chính xác khiếu nại của khách hàng."
        },
        {
          id: 20,
          text: "Nhân viên sales chỉ tập trung giới thiệu các tính năng cao cấp đắt tiền mà không biết nhu cầu thực tế của khách hàng là gì.",
          answer: "A",
          explanation: "Đây là cái hố hành vi tư vấn sai lệch (Hiện trạng - A), nhân viên bán thứ mình có chứ không bán thứ khách hàng cần, dẫn đến lãng phí thời gian và làm giảm tỷ lệ chốt đơn."
        },
        {
          id: 21,
          text: "Duy trì cuộc gọi tư vấn trung bình kéo dài trên 15 phút với mỗi khách hàng quan tâm.",
          answer: "P",
          explanation: "Con số 15 phút trông giống mục tiêu đo lường (B). Nhưng duy trì thời lượng gọi chỉ là một tiêu chuẩn hành động (Path - P) để đảm bảo sales tư vấn kỹ. Đích đến thực sự (B) là khách hiểu rõ giá trị sản phẩm và tự nguyện mua."
        },
        {
          id: 22,
          text: "Đội ngũ kinh doanh sở hữu một quy trình phối hợp tự động hóa hoàn toàn từ lúc nhận thông tin khách cho đến khi giao hàng.",
          answer: "B",
          explanation: "Đây là trạng thái hệ thống hoàn chỉnh (Đích đến - B) giúp tối ưu thời gian giao dịch. Đây là kết quả đích đến của việc chuyển đổi số vận hành, không phải là bản thân công cụ phần mềm."
        },
        {
          id: 23,
          text: "Thiết lập hệ thống kịch bản upsell tự động gợi ý sản phẩm đi kèm ngay trước khi khách hàng bấm nút thanh toán trên website.",
          answer: "P",
          explanation: "Thiết lập kịch bản gợi ý tự động là một hành động kỹ thuật (Path - P) nhằm gia tăng giá trị đơn hàng. Nó là công cụ bán chéo, đích đến thực sự (B) là tăng giá trị trung bình trên mỗi đơn hàng (AOV)."
        },
        {
          id: 24,
          text: "Nhân viên bán hàng bị bối rối, im lặng hoặc cãi lý khi khách hàng so sánh sản phẩm của mình với đối thủ có giá rẻ hơn.",
          answer: "A",
          explanation: "Đây là cái hố năng lực đối thoại của nhân sự (Hiện trạng - A), phản ánh việc thiếu tự tin và thiếu sự chuẩn bị về kiến thức sản phẩm và kỹ năng xử lý phản đối cạnh tranh."
        },
        {
          id: 25,
          text: "Đạt vị thế là đơn vị tư vấn giải pháp chuyển đổi số uy tín nhất được khách hàng ưu tiên lựa chọn mỗi khi có nhu cầu nâng cấp hệ thống.",
          answer: "B",
          explanation: "Đây là đích đến về mặt định vị vị thế thương hiệu (Đích đến - B) trong tâm trí khách hàng ở tương lai. Đây là cái đích lâu dài, không phải hành động tiếp thị cụ thể."
        },
        {
          id: 26,
          text: "Yêu cầu nhân viên kinh doanh phải ghi lại đầy đủ lý do khách hàng từ chối mua vào hệ thống sau mỗi cuộc gọi.",
          answer: "P",
          explanation: "Nhiều người nghĩ thu thập dữ liệu là đích đến. Nhưng 'ghi lại lý do' chỉ là một quy định hành động (Path - P) thu thập dữ liệu thô. Đích đến thực sự (B) là doanh nghiệp có dữ liệu phản hồi để cải tiến sản phẩm tốt hơn."
        },
        {
          id: 27,
          text: "Doanh nghiệp liên tục tiêu tốn ngân sách lớn để chạy quảng cáo tìm khách hàng mới vì khách hàng cũ mua một lần rồi không quay lại.",
          answer: "A",
          explanation: "Đây là cái hố hệ thống giữ chân khách hàng (Hiện trạng - A), phễu bán hàng bị rò rỉ nghiêm trọng ở phần đáy do chất lượng chăm sóc khách hàng hoặc chất lượng sản phẩm quá tệ."
        },
        {
          id: 28,
          text: "Khách hàng cảm thấy giá trị nhận được lớn hơn gấp nhiều lần so với số tiền họ bỏ ra mua sản phẩm.",
          answer: "B",
          explanation: "Đây là cảm xúc và nhận thức giá trị thặng dư (Đích đến - B) của khách hàng - cái đích cao nhất của việc định vị giá trị sản phẩm. Nó không phải là một chiến lược giá hay chiết khấu tạm thời."
        },
        {
          id: 29,
          text: "Áp dụng chính sách 'Hoàn tiền 100% không cần lý do trong vòng 30 ngày' để gạt bỏ hoàn toàn nỗi sợ rủi ro mua hàng của khách.",
          answer: "P",
          explanation: "Chính sách hoàn tiền chỉ là một công cụ bán hàng (Path - P) giúp giảm rào cản tâm lý mua hàng ban đầu. Đích đến (B) là khách hàng tin tưởng và tự tin ra quyết định mua hàng."
        },
        {
          id: 30,
          text: "Nhân viên sales thường xuyên trích một phần hoa hồng cá nhân để giảm giá ngầm cho khách nhằm đạt chỉ tiêu doanh số cá nhân.",
          answer: "A",
          explanation: "Đây là cái hố đạo đức nghề nghiệp và thói quen bán hàng sai lệch (Hiện trạng - A), gây ảnh hưởng nghiêm trọng tới biên lợi nhuận của doanh nghiệp và tạo ra tiền lệ xấu phá giá thị trường."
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
          text: "Doanh nghiệp không có dòng tiền dự trữ, dẫn đến việc không thể trả lương đúng hạn cho nhân viên khi gặp biến động thị trường.",
          answer: "A",
          explanation: "Đây là cái hố tài chính vận hành (Hiện trạng - A) gây mất niềm tin và làm tan rã đội ngũ. Triệu chứng là trễ lương, nhưng cái hố thực sự là quản lý dòng tiền yếu kém."
        },
        {
          id: 2,
          text: "Tự động hóa hoàn toàn quy trình phê duyệt chi phí nội bộ, rút ngắn thời gian từ 3 ngày xuống còn dưới 1 giờ.",
          answer: "B",
          explanation: "Đây là trạng thái hiệu suất lý tưởng (Đích đến - B) về mặt thời gian vận hành. Nó đại diện cho đích đến tối ưu hóa quy trình hành chính thành công, giúp giải phóng nguồn lực."
        },
        {
          id: 3,
          text: "Xây dựng và ban hành bảng quy trình thao tác chuẩn (SOP) cho việc kiểm tra chất lượng sản phẩm đầu vào.",
          answer: "P",
          explanation: "Viết SOP chỉ là tạo ra công cụ hướng dẫn (Path - P). Đích đến (B) là chất lượng sản phẩm ổn định, không có lỗi. Bản thân SOP chỉ là con đường đi chứ không phải kết quả."
        },
        {
          id: 4,
          text: "Phòng sản xuất và phòng kinh doanh thường xuyên đổ lỗi cho nhau mỗi khi đơn hàng bị giao trễ hẹn.",
          answer: "A",
          explanation: "Đây là cái hố phối hợp liên phòng ban (Hiện trạng - A), thể hiện việc thiếu quy trình bàn giao rõ ràng và văn hóa đổ lỗi trong tổ chức, làm tổn hại uy tín doanh nghiệp."
        },
        {
          id: 5,
          text: "Sử dụng mô hình BSC (Balanced Scorecard) để phân bổ mục tiêu chiến lược của công ty xuống các phòng ban.",
          answer: "P",
          explanation: "BSC là một công cụ quản trị chiến lược (Path - P). Việc sử dụng nó chỉ là phương pháp hành động, không phải là kết quả thực tế đạt được của doanh nghiệp."
        }
      ],
      2: [
        {
          id: 6,
          text: "Tỷ lệ nhân sự nghỉ việc tại bộ phận kỹ thuật lên tới 40% trong vòng 6 tháng qua.",
          answer: "A",
          explanation: "Đây là triệu chứng cảnh báo nguy hiểm về văn hóa làm việc hoặc cơ chế đãi ngộ (Hiện trạng - A). Nó là hiện trạng tiêu cực cần phân tích nguyên nhân gốc rễ để lấp hố."
        },
        {
          id: 7,
          text: "Xây dựng môi trường làm việc hạnh phúc, nơi nhân viên có lộ trình phát triển sự nghiệp rõ ràng và cống hiến hết mình.",
          answer: "B",
          explanation: "Đây là trạng thái văn hóa doanh nghiệp lý tưởng (Đích đến - B) mà tổ chức hướng tới. Không có công cụ kỹ thuật nào ở đây, chỉ có cái đích về con người và sự gắn kết."
        },
        {
          id: 8,
          text: "Thực hiện khảo sát mức độ hài lòng của nhân viên định kỳ 6 tháng một lần để tìm ra nguyên nhân nghỉ việc.",
          answer: "P",
          explanation: "Khảo sát dễ bị nhầm thành mục tiêu. Nhưng thực chất nó là một công cụ/hành động đo lường (Path - P) để tìm giải pháp cải thiện văn hóa doanh nghiệp chứ bản thân nó không giải quyết được vấn đề."
        },
        {
          id: 9,
          text: "Quyết định mở rộng nhà xưởng sản xuất hoàn toàn dựa trên phán đoán cảm tính của Giám đốc thay vì số liệu nghiên cứu thị trường.",
          answer: "A",
          explanation: "Đây là cái hố tư duy quản trị cảm tính (Hiện trạng - A), gây rủi ro lãng phí vốn lớn và đưa doanh nghiệp vào thế bị động trước biến động thực tế."
        },
        {
          id: 10,
          text: "Thiết lập quỹ dự phòng tài chính khẩn cấp tương đương 6 tháng chi phí vận hành cố định của toàn doanh nghiệp.",
          answer: "P",
          explanation: "Hành động 'thiết lập/trích lập quỹ' là giải pháp tài chính (Path - P). Đích đến (B) là sự sống sót và phát triển bền vững của doanh nghiệp trước các biến cố thị trường đột ngột."
        },
        {
          id: 11,
          text: "Công ty có khả năng thích ứng linh hoạt trước mọi thay đổi đột ngột của chính sách vĩ mô mà không bị gián đoạn chuỗi cung ứng.",
          answer: "B",
          explanation: "Đây là năng lực thích ứng (Đích đến - B) - trạng thái bền bỉ cốt lõi của doanh nghiệp. Đây là đích đến của việc quản trị rủi ro tốt chứ không phải một công cụ bảo hiểm."
        },
        {
          id: 12,
          text: "Ban quản trị dành 80% thời gian để giải quyết các sự vụ phát sinh hàng ngày thay vì tập trung hoạch định chiến lược phát triển.",
          answer: "A",
          explanation: "Đây là cái hố quản trị sự vụ (Hiện trạng - A) của cấp điều hành, phản ánh sự thiếu phân quyền và thiếu hệ thống quy trình vận hành tự động."
        },
        {
          id: 13,
          text: "Áp dụng phương pháp quản lý dự án Agile/Scrum để tăng tốc độ phát triển sản phẩm công nghệ mới.",
          answer: "P",
          explanation: "Agile/Scrum chỉ là phương pháp luận và công cụ vận hành dự án (Path - P). Đích đến (B) là sản phẩm ra mắt thị trường nhanh chóng và đáp ứng đúng nhu cầu khách hàng."
        },
        {
          id: 14,
          text: "Doanh nghiệp sở hữu hệ thống dữ liệu kinh doanh tập trung (Dashboard), giúp cập nhật số liệu doanh thu tức thì theo thời gian thực.",
          answer: "B",
          explanation: "Đây là trạng thái sở hữu năng lực quản trị số hóa thành công (Đích đến - B). Nó là kết quả đầu ra lý tưởng của quá trình chuyển đổi số, giúp ra quyết định nhanh."
        },
        {
          id: 15,
          text: "Triển khai phần mềm chấm công bằng khuôn mặt (FaceID) để siết chặt kỷ luật giờ giấc làm việc của nhân viên.",
          answer: "P",
          explanation: "FaceID chỉ là công cụ giám sát hành chính (Path - P). Kỷ luật tự giác và hiệu suất công việc thực tế của nhân viên mới là Đích đến (B) cần hướng tới."
        }
      ],
      3: [
        {
          id: 16,
          text: "Nhân viên phòng ban khác nhau không hiểu rõ chức năng nhiệm vụ của nhau dẫn đến việc bàn giao công việc chồng chéo, chậm tiến độ.",
          answer: "A",
          explanation: "Đây là cái hố cấu trúc tổ chức và phân nhiệm (Hiện trạng - A). Nó là nguyên nhân gốc rễ gây ra sự chậm trễ và mâu thuẫn nội bộ chứ không chỉ đơn thuần là việc nhân viên làm việc kém."
        },
        {
          id: 17,
          text: "Thiết lập KPI chi tiết cho từng vị trí nhân sự dựa trên mô hình phân rã mục tiêu OKR của công ty.",
          answer: "P",
          explanation: "Việc phân rã mục tiêu và thiết lập KPI là giải pháp hành động quản trị (Path - P). Đích đến thực sự (B) là nhân viên chủ động làm việc hiệu quả và đạt chỉ tiêu chung."
        },
        {
          id: 18,
          text: "Doanh nghiệp hoạt động trơn tru ngay cả khi người sáng lập vắng mặt trong vòng 3 tháng liên tiếp mà không bị sụt giảm doanh số.",
          answer: "B",
          explanation: "Đây là trạng thái giải phóng lãnh đạo lý tưởng (Đích đến - B) - hệ thống tự vận hành xuất sắc. Đây là cái đích cao nhất của việc xây dựng hệ thống quy trình bài bản."
        },
        {
          id: 19,
          text: "Thuê công ty tư vấn bên ngoài tiến hành tái cấu trúc bộ máy nhân sự toàn công ty.",
          answer: "P",
          explanation: "Thuê tư vấn tái cấu trúc chỉ là một hành động/giải pháp chuyển đổi (Path - P) để sửa chữa bộ máy. Đích đến (B) là một bộ máy vận hành tinh gọn, hiệu quả và tối ưu chi phí."
        },
        {
          id: 20,
          text: "Sản phẩm của công ty bị mất dần lợi thế cạnh tranh do công nghệ cốt lõi đã cũ kỹ nhưng công ty không có ngân sách nghiên cứu cải tiến.",
          answer: "A",
          explanation: "Đây là cái hố công nghệ và năng lực đổi mới sáng tạo (Hiện trạng - A) đang đe dọa trực tiếp sự tồn vong dài hạn của doanh nghiệp, phản ánh việc đầu tư sai lệch."
        },
        {
          id: 21,
          text: "Duy trì tỷ lệ kiểm tra mẫu ngẫu nhiên tối thiểu 5% trên mỗi lô hàng xuất kho.",
          answer: "P",
          explanation: "Duy trì tỷ lệ kiểm tra mẫu chỉ là một tiêu chuẩn hành động kiểm soát (Path - P). Đích đến (B) là chất lượng sản phẩm ổn định và đạt được sự hài lòng của khách hàng."
        },
        {
          id: 22,
          text: "Đội ngũ nhân sự kế cận có năng lực xuất sắc, sẵn sàng thay thế các vị trí lãnh đạo chủ chốt khi cần thiết mà không gây xáo trộn.",
          answer: "B",
          explanation: "Đây là trạng thái sở hữu nguồn nhân lực dự phòng chất lượng cao (Đích đến - B). Đây là kết quả của chiến lược quy hoạch cán bộ nguồn dài hạn chứ không phải một công cụ quản lý."
        },
        {
          id: 23,
          text: "Áp dụng mô hình 5S (Sàng lọc, Sắp xếp, Sạch sẽ, Săn sóc, Sẵn sàng) tại khu vực nhà xưởng để tối ưu hóa không gian và an toàn lao động.",
          answer: "P",
          explanation: "5S chỉ là một phương pháp tổ chức nơi làm việc (Path - P). Đích đến (B) là năng suất lao động cao, giảm thiểu tai nạn và lãng phí thời gian tìm kiếm công cụ."
        },
        {
          id: 24,
          text: "Công ty liên tục gặp khủng hoảng truyền thông do không có quy trình phát ngôn chính thức và nhân viên tự ý trả lời báo chí.",
          answer: "A",
          explanation: "Đây là cái hố quản trị truyền thông và kỷ luật nội bộ (Hiện trạng - A), phản ánh sự thiếu kiểm soát và thiếu quy định phát ngôn thống nhất gây hại uy tín."
        },
        {
          id: 25,
          text: "Trở thành thương hiệu đứng đầu về mức độ tin cậy và sự hài lòng trong ngành cung cấp dịch vụ logistics.",
          answer: "B",
          explanation: "Đây là đích đến định vị uy tín thương hiệu (Đích đến - B) trong tâm trí khách hàng. Đây là cái đích rốt ráo, không phải là một công cụ hay chiến dịch tiếp thị cụ thể."
        },
        {
          id: 26,
          text: "Đăng ký bảo hộ sở hữu trí tuệ cho toàn bộ các thiết kế bao bì sản phẩm mới trước khi tung ra thị trường.",
          answer: "P",
          explanation: "Đây là hành động pháp lý bảo vệ tài sản (Path - P). Đích đến thực sự (B) là độc quyền thương mại và loại bỏ rủi ro bị đối thủ làm nhái sản phẩm gây tổn thất."
        },
        {
          id: 27,
          text: "Doanh nghiệp không tối ưu được chi phí sản xuất do hệ thống máy móc thường xuyên gặp sự cố kỹ thuật đột xuất làm gián đoạn dây chuyền.",
          answer: "A",
          explanation: "Đây là cái hố quản lý bảo trì thiết bị (Hiện trạng - A) khiến chi phí vận hành tăng vọt và thời gian giao hàng không đảm bảo, thể hiện sự thiếu chủ động."
        },
        {
          id: 28,
          text: "Thông tin nội bộ và chiến lược giá của công ty thường xuyên bị rò rỉ cho đối thủ cạnh tranh.",
          answer: "A",
          explanation: "Đây là triệu chứng rò rỉ dữ liệu phản ánh cái hố bảo mật thông tin nội bộ (Hiện trạng - A). Nguyên nhân có thể do quản lý phân quyền lỏng lẻo hoặc ý thức nhân sự kém."
        },
        {
          id: 29,
          text: "Sử dụng mô hình OKRs (Objectives and Key Results) để quản lý tiến độ hoàn thành công việc của toàn công ty.",
          answer: "P",
          explanation: "OKRs chỉ là một phương pháp luận quản trị mục tiêu (Path - P) giúp đồng bộ hóa tổ chức. Đích đến thực sự (B) là sự tập trung nguồn lực và hoàn thành vượt chỉ tiêu kinh doanh."
        },
        {
          id: 30,
          text: "Doanh nghiệp có cơ cấu chi phí tối ưu, giúp biên lợi nhuận gộp luôn đạt mức dẫn đầu ngành.",
          answer: "B",
          explanation: "Đây là trạng thái hiệu quả tài chính lý tưởng (Đích đến - B) của mô hình kinh doanh, thể hiện lợi thế cạnh tranh bền vững về mặt tối ưu chi phí."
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
          explanation: "Đây là thực trạng thiếu kết nối và tương tác giữa các thành viên gia đình ở hiện tại (Hiện trạng - A). Triệu chứng là chơi điện thoại, nhưng cái hố thực sự là sự cô đơn của trẻ."
        },
        {
          id: 2,
          text: "Thiết lập quy tắc không sử dụng thiết bị điện tử trong bữa ăn tối để các thành viên tập trung trò chuyện.",
          answer: "P",
          explanation: "Đây là một quy tắc ứng xử cụ thể trong gia đình để cải thiện giao tiếp (Path - P). Nó là phương tiện/hành động gỡ bỏ rào cản công nghệ, không phải kết quả."
        },
        {
          id: 3,
          text: "Các thành viên trong gia đình luôn thấu hiểu, cởi mở chia sẻ mọi niềm vui nỗi buồn cùng nhau hàng ngày.",
          answer: "B",
          explanation: "Đây là không khí gắn kết lý tưởng mà gia đình muốn hướng tới ở tương lai (Đích đến - B). Đây là đích đến tinh thần tối thượng, không chứa công cụ cụ thể."
        },
        {
          id: 4,
          text: "Vợ chồng thường xuyên căng thẳng và cãi vã lớn trước mặt con cái vì những bất đồng tài chính nhỏ.",
          answer: "A",
          explanation: "Đây là hành vi bất hòa thực tế đang gây ảnh hưởng xấu tới tâm lý con trẻ hiện tại (Hiện trạng - A), phản ánh cái hố trong việc quản lý cảm xúc khi xung đột."
        },
        {
          id: 5,
          text: "Áp dụng nguyên tắc dừng đối thoại 5 phút khi cảm xúc dâng cao để tránh những lời nói gây tổn thương nhau.",
          answer: "P",
          explanation: "Đây là kỹ thuật kiềm chế cảm xúc tiêu cực được hai vợ chồng thống nhất áp dụng (Path - P). Đây là giải pháp xử lý khủng hoảng giao tiếp tạm thời."
        }
      ],
      2: [
        {
          id: 6,
          text: "Tỷ lệ cãi vã giữa các thành viên trong gia đình giảm đáng kể sau khi áp dụng luật phân công việc nhà.",
          answer: "B",
          explanation: "Giảm cãi vã nghe giống như kết quả trung gian, nhưng đây chính là trạng thái bình yên, hòa thuận (Đích đến - B) mà mọi người mong ước. Phương pháp (P) là luật phân công."
        },
        {
          id: 7,
          text: "Con cái dành trung bình dưới 1 giờ mỗi ngày cho các thiết bị điện tử giải trí.",
          answer: "B",
          explanation: "Đây là mục tiêu đo lường hành vi lành mạnh của con (Đích đến - B) giúp bảo vệ tinh thần trẻ. Công cụ thực hiện (P) có thể là khóa màn hình tự động."
        },
        {
          id: 8,
          text: "Thực hiện khóa ứng dụng Youtube trên máy tính bảng của con sau 8 giờ tối hàng ngày.",
          answer: "P",
          explanation: "Đây chỉ là một công cụ kỹ thuật kiểm soát (Path - P). Đích đến (B) là trẻ có giấc ngủ ngon và tự chủ phân bổ thời gian học/chơi lành mạnh chứ không phải chiếc iPad bị khóa."
        },
        {
          id: 9,
          text: "Bố mẹ nuông chiều con thái quá, làm hộ con mọi việc từ quét nhà đến mặc quần áo khiến con thiếu kỹ năng tự lập.",
          answer: "A",
          explanation: "Đây là cái hố tư duy bảo bọc sai lầm của cha mẹ (Hiện trạng - A), cướp đi cơ hội rèn luyện tính độc lập tự chủ của trẻ, tạo ra sự phụ thuộc dài hạn."
        },
        {
          id: 10,
          text: "Tạo một bảng khen thưởng (Behavior Chart) dán sticker mỗi khi con hoàn thành việc tự dọn phòng ngủ của mình.",
          answer: "P",
          explanation: "Bảng khen thưởng chỉ là công cụ tạo động lực hành vi (Path - P). Đích đến (B) là thói quen ngăn nắp và tính tự chịu trách nhiệm của con được hình thành tự nhiên."
        },
        {
          id: 11,
          text: "Gia đình có nguồn tài chính an toàn, đủ sức chi trả cho các hoạt động giáo dục chất lượng cao của con cái mà không gặp áp lực.",
          answer: "B",
          explanation: "Đây là trạng thái an tâm tài chính gia đình (Đích đến - B) hướng tới tương lai. Nó là cái đích bền vững để con phát triển, không phải một giải pháp đầu tư cụ thể."
        },
        {
          id: 12,
          text: "Vợ chồng không có thời gian riêng tư dành cho nhau từ khi sinh con, khiến tình cảm ngày càng phai nhạt và dễ cáu gắt.",
          answer: "A",
          explanation: "Đây là cái hố thiếu sự chăm sóc mối quan hệ hôn nhân (Hiện trạng - A) khi bị cuốn vào guồng quay trách nhiệm, gây rạn nứt âm thầm."
        },
        {
          id: 13,
          text: "Lên lịch định kỳ cho 'Ngày hẹn hò' (Date Night) chỉ có 2 vợ chồng vào tối thứ Sáu cuối cùng của tháng.",
          answer: "P",
          explanation: "Lên lịch hẹn hò chỉ là một hành động cụ thể để hâm nóng tình cảm (Path - P). Đích đến (B) là sự thấu hiểu, gắn kết bền chặt và nuôi dưỡng tình cảm vợ chồng."
        },
        {
          id: 14,
          text: "Con cái tự tin bày tỏ chính kiến riêng của mình trước bố mẹ, ngay cả khi ý kiến đó khác biệt với quan điểm của người lớn.",
          answer: "B",
          explanation: "Đây là trạng thái tự tin và năng lực tư duy độc lập (Đích đến - B) của con. Đích đến là con được tôn trọng và tự do phát triển tư duy chứ không phải là sự phục tùng."
        },
        {
          id: 15,
          text: "Bố mẹ thường xuyên cãi vã tranh giành quyền can thiệp vào việc nuôi dạy con trước mặt con cái, làm con hoang mang không biết nghe ai.",
          answer: "A",
          explanation: "Đây là cái hố bất nhất quán trong phương pháp giáo dục (Hiện trạng - A) của cha mẹ, trực tiếp phá hủy kỷ luật gia đình và gây hoang mang tâm lý trẻ."
        }
      ],
      3: [
        {
          id: 16,
          text: "Thành lập một cuộc họp gia đình nhỏ hàng tuần để các thành viên đóng góp ý kiến về việc phân chia chi phí sinh hoạt chung.",
          answer: "P",
          explanation: "Họp gia đình chỉ là một giải pháp vận hành (Path - P) để đối thoại. Đích đến thực sự (B) là sự đồng thuận, minh bạch tài chính và gắn kết trách nhiệm giữa các thành viên."
        },
        {
          id: 17,
          text: "Con cái thường xuyên trốn học hoặc nói dối bố mẹ về điểm số ở trường vì sợ bị phạt nặng.",
          answer: "A",
          explanation: "Trốn học và nói dối là triệu chứng. Cái hố thực sự (Hiện trạng - A) là áp lực thành tích quá đà và hình phạt nặng nề khiến con không dám đối diện sự thật."
        },
        {
          id: 18,
          text: "Hai vợ chồng có sự đồng thuận 100% về mục tiêu giáo dục và phân chia tài chính trong gia đình mà không có xung đột âm ỉ.",
          answer: "B",
          explanation: "Đây là trạng thái đồng thuận và hòa hợp tuyệt đối (Đích đến - B) trong cuộc sống chung - cái đích cao nhất của sự chia sẻ và tôn trọng bạn đời."
        },
        {
          id: 19,
          text: "Đăng ký cho con tham gia khóa học kỹ năng sinh tồn dã ngoại vào kỳ nghỉ hè sắp tới.",
          answer: "P",
          explanation: "Khóa học chỉ là một công cụ/phương tiện huấn luyện (Path - P). Đích đến (B) là sự kiên cường, tính tự lập và khả năng thích ứng của con trước thử thách."
        },
        {
          id: 20,
          text: "Bố mẹ luôn sử dụng điện thoại khi đang chơi cùng con, chỉ trả lời qua loa khi con hỏi chuyện.",
          answer: "A",
          explanation: "Đây là cái hố hiện diện giả tạo (Hiện trạng - A), bố mẹ bên con về thể xác nhưng xa cách về tinh thần, làm trẻ cảm thấy không được tôn trọng ngay trong nhà."
        },
        {
          id: 21,
          text: "Duy trì thói quen viết nhật ký biết ơn gia đình 3 dòng mỗi tối cùng con trước khi đi ngủ.",
          answer: "P",
          explanation: "Nhật ký biết ơn nghe như đích đến tâm hồn. Nhưng 'viết nhật ký' là hành động rèn luyện (Path - P). Đích đến (B) là tư duy tích cực, lòng trắc ẩn được nuôi dưỡng."
        },
        {
          id: 22,
          text: "Ngôi nhà luôn là nơi bình yên nhất, tràn ngập tiếng cười và là điểm tựa tinh thần vững chắc cho mỗi thành viên khi trở về.",
          answer: "B",
          explanation: "Đây là trạng thái cảm xúc của tổ ấm lý tưởng (Đích đến - B) - điều thực sự mong muốn cốt lõi của mọi gia đình. Nó không phải là tài sản vật chất hay căn nhà to."
        },
        {
          id: 23,
          text: "Tham khảo ý kiến chuyên gia tâm lý học đường khi nhận thấy con có những biểu hiện trầm cảm hoặc thu mình bất thường.",
          answer: "P",
          explanation: "Tham khảo ý kiến chuyên gia là hành động tìm kiếm giải pháp chuyên môn (Path - P) để hỗ trợ. Đích đến (B) là sức khỏe tinh thần của con được hồi phục và cân bằng."
        },
        {
          id: 24,
          text: "Bố mẹ áp đặt định hướng thi đại học khối ngành Y theo truyền thống gia đình mặc dù con có đam mê thiết kế đồ họa.",
          answer: "A",
          explanation: "Đây là cái hố áp đặt ước mơ và kỳ vọng ích kỷ của cha mẹ lên cuộc đời con (Hiện trạng - A), tạo ra áp lực tâm lý nặng nề và dễ gây rạn nứt."
        },
        {
          id: 25,
          text: "Con cái tự giác làm việc nhà, phụ giúp bố mẹ nấu ăn và dọn dẹp với thái độ vui vẻ, tự nguyện mà không cần phần thưởng thúc ép.",
          answer: "B",
          explanation: "Đây là thói quen chịu trách nhiệm tự nguyện (Đích đến - B) - cái đích của việc giáo dục ý thức gia đình thành công chứ không phải do bị bắt buộc."
        },
        {
          id: 26,
          text: "Mua các trò chơi giáo dục và sách tương tác để cả nhà cùng đọc và thảo luận vào tối thứ Năm hàng tuần.",
          answer: "P",
          explanation: "Mua sách và đồ chơi chỉ là công cụ tương tác (Path - P). Đích đến (B) là tư duy phản biện và thói quen đọc sách của con được phát triển tự nhiên qua thảo luận."
        },
        {
          id: 27,
          text: "Ông bà nuông chiều cháu thái quá, thường xuyên cho cháu ăn kẹo ngọt và xem điện thoại thả ga mặc kệ bố mẹ phản đối.",
          answer: "A",
          explanation: "Đây là cái hố mâu thuẫn ranh giới giáo dục giữa các thế hệ (Hiện trạng - A), gây nhiễu loạn kỷ luật sinh hoạt của trẻ và phá hoại kỷ luật của cha mẹ."
        },
        {
          id: 28,
          text: "Gia đình thiết lập được một lối sống lành mạnh, cân bằng giữa thời gian học tập, làm việc và vận động thể chất ngoài trời.",
          answer: "B",
          explanation: "Đây là trạng thái lối sống cân bằng, khỏe mạnh (Đích đến - B) của cả gia đình. Đây là kết quả đích đến lâu dài của việc đồng lòng duy trì các thói quen."
        },
        {
          id: 29,
          text: "Thống nhất và ký kết 'Bản cam kết kỷ luật công nghệ chung' quy định rõ giờ tắt wifi toàn nhà vào lúc 10 giờ tối.",
          answer: "P",
          explanation: "Bản cam kết kỷ luật công nghệ chỉ là công cụ hành vi hành chính (Path - P) để kiểm soát. Đích đến (B) là giấc ngủ chất lượng của cả nhà và tránh sự lệ thuộc thế giới ảo."
        },
        {
          id: 30,
          text: "Vợ chồng trẻ thường xuyên tranh cãi gay gắt về việc chọn trường công hay trường tư cho con học lớp 1.",
          answer: "A",
          explanation: "Đây là cái hố thiếu sự đồng thuận quan điểm giáo dục (Hiện trạng - A) của hai vợ chồng, biến việc học tập của con thành chiến trường xung đột quan điểm."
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
          text: "Bạn luôn cảm thấy quá tải công việc, thường xuyên trễ deadline các nhiệm vụ quan trọng dù ngày nào cũng làm việc đến 9 giờ tối.",
          answer: "A",
          explanation: "Đây là cái hố quản lý hiệu suất cá nhân (Hiện trạng - A). Triệu chứng là trễ deadline và quá tải, nhưng cái hố thực sự là làm việc thiếu khoa học và không biết ưu tiên."
        },
        {
          id: 2,
          text: "Làm chủ thời gian cá nhân, hoàn thành xuất sắc mọi dự án trước thời hạn và có nhiều thời gian trống để phát triển bản thân.",
          answer: "B",
          explanation: "Đây là năng lực quản lý thời gian lý tưởng (Đích đến - B) mà cá nhân vươn tới. Không có phương pháp cụ thể nào ở đây, chỉ có cái đích của sự tự chủ hiệu suất."
        },
        {
          id: 3,
          text: "Áp dụng ma trận Eisenhower để phân loại công việc hàng ngày thành 4 nhóm theo mức độ khẩn cấp và quan trọng.",
          answer: "P",
          explanation: "Ma trận Eisenhower chỉ là một công cụ tư duy (Path - P) giúp sắp xếp thứ tự ưu tiên. Đích đến (B) là sự tập trung tối đa vào các việc mang lại giá trị cao nhất."
        },
        {
          id: 4,
          text: "Bạn cảm thấy bế tắc, không biết cách chọn lọc thông tin hữu ích giữa hàng ngàn bài viết và video xuất hiện hàng ngày trên mạng xã hội.",
          answer: "A",
          explanation: "Đây là cái hố quá tải thông tin (Hiện trạng - A) do thiếu phương pháp lọc và lưu trữ tri thức cá nhân bài bản, dẫn đến lãng phí thời gian tiếp nhận."
        },
        {
          id: 5,
          text: "Xây dựng hệ thống quản lý tri thức cá nhân (Second Brain) trên phần mềm Notion theo cấu trúc PARA để lưu trữ tài liệu khoa học.",
          answer: "P",
          explanation: "Cài đặt hệ thống Notion theo PARA chỉ là hành động thiết lập công cụ lưu trữ (Path - P). Đích đến thực sự (B) là khả năng truy xuất thông tin nhanh để giải quyết vấn đề."
        }
      ],
      2: [
        {
          id: 6,
          text: "Tăng tốc độ đọc hiểu tài liệu chuyên ngành lên gấp 2 lần sau khi tham gia lớp học đọc nhanh.",
          answer: "B",
          explanation: "Dễ nhầm thành hành động đi học. Nhưng tăng tốc độ đọc hiểu là năng lực đầu ra đạt được (Đích đến - B). Công cụ học tập (P) mới là hành động luyện tập kỹ thuật đọc."
        },
        {
          id: 7,
          text: "Thực hành phương pháp Pomodoro bằng cách hẹn giờ làm việc tập trung 25 phút và nghỉ ngơi 5 phút.",
          answer: "P",
          explanation: "Pomodoro chỉ là công cụ hẹn giờ quản lý sự chú ý (Path - P). Đích đến (B) là trạng thái làm việc sâu (Deep Work) tập trung cao độ để hoàn thành công việc."
        },
        {
          id: 8,
          text: "Bạn thường xuyên trì hoãn viết báo cáo tổng kết, lựa chọn lướt TikTok hoặc dọn dẹp bàn làm việc để né tránh cảm giác áp lực.",
          answer: "A",
          explanation: "Đây là cái hố trì hoãn tâm lý (Hiện trạng - A), chọn việc dễ chịu ngắn hạn để né tránh cảm giác khó khăn của nhiệm vụ quan trọng, phản ánh sự thiếu kỷ luật cảm xúc."
        },
        {
          id: 9,
          text: "Sở hữu tư duy phát triển (Growth Mindset), luôn coi thất bại là cơ hội học hỏi và tự tin đón nhận các thử thách mới.",
          answer: "B",
          explanation: "Đây là trạng thái tư duy định hình thái độ sống (Đích đến - B) - nền tảng của mọi năng lực. Không có phương pháp cụ thể nào ở đây, chỉ có cái đích của tư duy tích cực."
        },
        {
          id: 10,
          text: "Viết cam kết phạt tiền 200k nộp vào quỹ từ thiện nếu không hoàn thành bài viết blog trước 12h đêm hàng tuần.",
          answer: "P",
          explanation: "Đây là giải pháp kỷ luật cưỡng bức tự đặt ra (Path - P) để thúc ép bản thân. Đích đến (B) là sự tự giác hoàn thành mục tiêu đều đặn mà không cần hình phạt tài chính."
        },
        {
          id: 11,
          text: "Bạn có khả năng tự tin giao tiếp, thuyết phục đối tác nước ngoài ký hợp đồng bằng tiếng Anh một cách trôi chảy.",
          answer: "B",
          explanation: "Đây là năng lực giao tiếp quốc tế xuất sắc đạt được (Đích đến - B) - điều người học thực sự mong muốn đạt tới chứ không phải bản thân việc học từ vựng."
        },
        {
          id: 12,
          text: "Bạn luôn cảm thấy tự ti, bối rối và nói ngắc ngứ mỗi khi được yêu cầu phát biểu ý kiến đột xuất trong các cuộc họp công ty.",
          answer: "A",
          explanation: "Đây là cái hố thiếu kỹ năng thuyết trình và ứng biến giao tiếp (Hiện trạng - A), cản trở trực tiếp cơ hội thể hiện năng lực bản thân trước tập thể."
        },
        {
          id: 13,
          text: "Luyện tập kỹ năng nói trước công chúng bằng cách quay video tự thuyết trình 3 phút về một chủ đề ngẫu nhiên hàng ngày.",
          answer: "P",
          explanation: "Quay video tự luyện tập chỉ là hành động thực hành rèn luyện (Path - P). Đích đến (B) là sự tự tin và thuyết phục khi đứng trước đám đông thực tế."
        },
        {
          id: 14,
          text: "Bạn có khả năng giải quyết các vấn đề kỹ thuật phức tạp của dự án một cách độc lập mà không cần sự trợ giúp liên tục của đồng nghiệp.",
          answer: "B",
          explanation: "Đây là năng lực làm việc độc lập chuyên sâu (Đích đến - B) - cái đích của việc tích lũy chuyên môn thành thạo qua nhiều thử thách."
        },
        {
          id: 15,
          text: "Bạn thường xuyên đưa ra quyết định đầu tư hoặc thay đổi công việc dựa vào cảm xúc nhất thời, dẫn đến sự hối hận sau đó.",
          answer: "A",
          explanation: "Đây là cái hố tư duy ra quyết định cảm tính (Hiện trạng - A), thiếu quy trình phân tích logic và đánh giá rủi ro khách quan trước khi hành động."
        }
      ],
      3: [
        {
          id: 16,
          text: "Áp dụng kỹ thuật 5 Whys (Hỏi 5 lần tại sao) để phân tích tìm ra nguyên nhân gốc rễ của mọi sự cố trong công việc.",
          answer: "P",
          explanation: "5 Whys chỉ là một công cụ tư duy phân tích (Path - P). Đích đến (B) là các quyết định xử lý sự cố chính xác và triệt để, không để lỗi lặp lại gây hại hệ thống."
        },
        {
          id: 17,
          text: "Bạn không thể nhớ tên và khuôn mặt của đối tác mới chỉ sau 10 phút trò chuyện tại các sự kiện kết nối.",
          answer: "A",
          explanation: "Đây là triệu chứng phản ánh cái hố thiếu sự tập trung lắng nghe chủ động và thiếu kỹ thuật ghi nhớ thông tin (Hiện trạng - A) trong kỹ năng xã hội."
        },
        {
          id: 18,
          text: "Bạn làm chủ hoàn toàn các mối quan hệ xã hội, luôn ghi nhớ sâu sắc thông tin của đối tác để tạo ấn tượng tin cậy.",
          answer: "B",
          explanation: "Đây là năng lực giao thiệp và xây dựng mạng lưới quan hệ (Đích đến - B) xuất sắc - cái đích rốt ráo của kỹ năng kết nối."
        },
        {
          id: 19,
          text: "Đăng ký tham gia câu lạc bộ Toastmasters để rèn luyện kỹ năng nói trước công chúng hàng tuần.",
          answer: "P",
          explanation: "Câu lạc bộ chỉ là một môi trường thực hành học tập (Path - P). Đích đến (B) là sự tự tin, kỹ năng hùng biện và lãnh đạo của bạn được nâng tầm vượt trội."
        },
        {
          id: 20,
          text: "Bạn dành hàng giờ mỗi ngày để tranh luận thắng thua với người lạ trên mạng xã hội về những chủ đề vô bổ.",
          answer: "A",
          explanation: "Đây là cái hố quản lý năng lượng và thời gian vô ích (Hiện trạng - A), phản ánh sự thiếu kỷ luật kiểm soát hành vi và xao nhãng mục tiêu cá nhân."
        },
        {
          id: 21,
          text: "Cài đặt chế độ khóa ứng dụng tự động giới hạn thời gian sử dụng các app mạng xã hội tối đa 30 phút/ngày.",
          answer: "P",
          explanation: "Khóa ứng dụng mạng xã hội chỉ là công cụ kỹ thuật hỗ trợ kiểm soát (Path - P). Đích đến (B) là sự tự chủ tâm lý và tập trung năng lượng vào các hoạt động có giá trị."
        },
        {
          id: 22,
          text: "Sở hữu khả năng tự học xuất sắc, có thể nhanh chóng làm chủ một công nghệ/ngôn ngữ lập trình mới chỉ trong vòng 2 tuần.",
          answer: "B",
          explanation: "Đây là năng lực tự học siêu tốc (Đích đến - B) - cái đích cốt lõi giúp bạn thích ứng với mọi biến động công nghệ mà không cần trường lớp đào tạo dài hạn."
        },
        {
          id: 23,
          text: "Áp dụng phương pháp học tập Feynman bằng cách cố gắng giải thích lại kiến thức khó cho một đứa trẻ hiểu.",
          answer: "P",
          explanation: "Phương pháp Feynman chỉ là một kỹ thuật học tập chủ động (Path - P). Đích đến (B) là sự thấu hiểu sâu sắc bản chất kiến thức và khả năng truyền đạt thông tin đơn giản."
        },
        {
          id: 24,
          text: "Bạn thường xuyên nhận lời làm hộ việc cho đồng nghiệp do ngại từ chối, dẫn đến việc công việc của chính mình bị trễ deadline.",
          answer: "A",
          explanation: "Đây là cái hố thiếu năng lực thiết lập ranh giới cá nhân (Hiện trạng - A), hội chứng thích làm hài lòng người khác gây ảnh hưởng trực tiếp tới hiệu suất của bạn."
        },
        {
          id: 25,
          text: "Trở thành chuyên gia tư vấn chiến lược độc lập được các doanh nghiệp lớn săn đón và sẵn sàng trả mức thu nhập cao.",
          answer: "B",
          explanation: "Đây là vị thế chuyên môn và mục tiêu sự nghiệp đỉnh cao ở tương lai (Đích đến - B). Đây là cái đích rốt ráo của cả hành trình tích lũy năng lực lâu dài."
        },
        {
          id: 26,
          text: "Thiết lập hệ thống checklist công việc bắt buộc phải kiểm tra trước khi gửi sản phẩm báo cáo cho cấp trên.",
          answer: "P",
          explanation: "Checklist chỉ là công cụ kiểm soát lỗi hành chính và kỹ thuật (Path - P). Đích đến (B) là chất lượng báo cáo gửi đi luôn đạt độ chính xác 100% không tì vết."
        },
        {
          id: 27,
          text: "Bạn không thể tập trung làm việc quá 10 phút, đầu óc liên tục nghĩ ngợi lung tung và muốn đứng dậy đi tìm việc khác làm.",
          answer: "A",
          explanation: "Đây là cái hố khả năng tập trung kém (Hiện trạng - A), tâm trí luôn ở trạng thái xao động do thói quen tiếp nhận quá nhiều kích thích ngắn hạn từ mạng xã hội."
        },
        {
          id: 28,
          text: "Tâm trí luôn ở trạng thái tập trung cao độ, tĩnh lặng và bình tĩnh giải quyết các nhiệm vụ phức tạp dưới áp lực cao.",
          answer: "B",
          explanation: "Đây là năng lực kiểm soát tâm trí và sự chú ý đỉnh cao (Đích đến - B) - đích đến rốt ráo của việc rèn luyện chánh niệm và làm chủ tư duy."
        },
        {
          id: 29,
          text: "Thực hành bài tập thở 4-7-8 trong vòng 5 phút mỗi khi cảm thấy căng thẳng trước khi bước vào cuộc họp quan trọng.",
          answer: "P",
          explanation: "Kỹ thuật thở chỉ là giải pháp sinh lý tạm thời để điều hòa nhịp tim (Path - P). Đích đến (B) là sự tự tin, làm chủ cảm xúc và bình tĩnh trình bày ý kiến."
        },
        {
          id: 30,
          text: "Bạn thường xuyên đọc lướt các bài báo chuyên ngành một cách hời hợt, chỉ nhớ tiêu đề mà không hiểu sâu bản chất vấn đề.",
          answer: "A",
          explanation: "Đây là cái hố học tập hời hợt, thiếu chiều sâu tư duy phân tích (Hiện trạng - A), khiến kiến thức của bạn chỉ dừng lại ở mức nông và không thể ứng dụng."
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
          text: "Bạn luôn tiêu hết sạch lương ngay trong 2 tuần đầu tháng và phải đi vay mượn bạn bè để chi tiêu cho nửa tháng còn lại.",
          answer: "A",
          explanation: "Đây là cái hố quản trị dòng tiền cá nhân (Hiện trạng - A), phản ánh thói quen chi tiêu vượt quá năng lực tài chính và thiếu kiểm soát dòng tiền."
        },
        {
          id: 2,
          text: "Sở hữu một danh mục tài sản tích lũy vững chắc, tạo ra dòng tiền thụ động đều đặn đủ chi trả toàn bộ chi phí sinh hoạt tối thiểu.",
          answer: "B",
          explanation: "Đây là trạng thái tự do tài chính lý tưởng (Đích đến - B) mà người chơi hướng tới. Không có phương pháp đầu tư cụ thể nào ở đây, chỉ có cái đích của sự tự do tài chính."
        },
        {
          id: 3,
          text: "Áp dụng phương pháp phân bổ thu nhập vào '6 chiếc hũ' ngay khi nhận lương để chia tiền cho các mục đích chi tiêu rõ ràng.",
          answer: "P",
          explanation: "Phương pháp 6 chiếc hũ chỉ là một công cụ phân bổ tài chính (Path - P). Đích đến (B) là sự cân bằng dòng tiền và tích lũy đều đặn hàng tháng chứ không phải các tài khoản tiết kiệm."
        },
        {
          id: 4,
          text: "Bạn sở hữu 3 thẻ tín dụng và tất cả đều đang ở trạng thái chạm hạn mức nợ do thói quen mua sắm ngẫu hứng.",
          answer: "A",
          explanation: "Đây là cái hố nợ tiêu dùng độc hại (Hiện trạng - A), phản ánh thói quen lạm dụng đòn bẩy tài chính sai mục đích để mua sắm tiêu sản thay vì tài sản."
        },
        {
          id: 5,
          text: "Trích lập tự động 10% thu nhập hàng tháng chuyển vào tài khoản tiết kiệm gửi góp online không được phép rút trước hạn.",
          answer: "P",
          explanation: "Đây là hành động thiết lập kỷ luật tiết kiệm tự động (Path - P) - quy tắc trả cho mình trước. Nó là giải pháp tích lũy, không phải cái đích giàu có rốt ráo."
        }
      ],
      2: [
        {
          id: 6,
          text: "Tỷ lệ tích lũy của cá nhân đạt mốc 30% thu nhập hàng tháng ổn định trong vòng 1 năm qua.",
          answer: "B",
          explanation: "Dễ nhầm thành chỉ số hành động. Nhưng đạt tỷ lệ tích lũy 30% là kết quả đầu ra thành công (Đích đến - B) của quá trình tối ưu chi tiêu. Hành động (P) mới là cắt giảm chi phí."
        },
        {
          id: 7,
          text: "Xây dựng bảng kế hoạch chi trả nợ chi tiết theo thứ tự lãi suất từ cao xuống thấp để dứt điểm các khoản nợ xấu.",
          answer: "P",
          explanation: "Bảng kế hoạch chi trả nợ chỉ là giải pháp hành động (Path - P) để xử lý nợ. Đích đến (B) là trạng thái tự do, không còn bất kỳ khoản nợ xấu nào đè nặng lên tâm lý."
        },
        {
          id: 8,
          text: "Bạn thường xuyên mua các gói đăng ký dịch vụ giải trí nhưng cả năm chỉ dùng vài lần, gây lãng phí hàng triệu đồng.",
          answer: "A",
          explanation: "Đây là cái hố rò rỉ dòng tiền âm thầm (Hiện trạng - A) do thói quen mua sắm theo trào lưu mà không thực sự sử dụng, làm mòn tài khoản."
        },
        {
          id: 9,
          text: "Sở hữu quỹ dự phòng khẩn cấp tương đương 6 tháng chi phí sinh hoạt giúp bạn an tâm trước mọi biến cố mất việc hay ốm đau.",
          answer: "B",
          explanation: "Đây là trạng thái an toàn tài chính (Đích đến - B) - tấm khiên bảo vệ cuộc sống. Đây là cái đích của quản trị rủi ro tài chính chứ không phải một công cụ sinh lời."
        },
        {
          id: 10,
          text: "Mở tài khoản giao dịch chứng khoán tại công ty uy tín để chuẩn bị tham gia thị trường đầu tư.",
          answer: "P",
          explanation: "Mở tài khoản chỉ là hành động tạo công cụ (Path - P). Đích đến (B) là danh mục đầu tư sinh lời bền vững gia tăng tài sản ròng chứ không phải bản thân tài khoản chứng khoán."
        },
        {
          id: 11,
          text: "Bạn có khả năng tự tin đưa ra các quyết định đầu tư bất động sản dựa trên phân tích dòng tiền và quy hoạch pháp lý rõ ràng.",
          answer: "B",
          explanation: "Đây là năng lực đầu tư thông thái và làm chủ tài sản (Đích đến - B) ở tương lai - cái đích của việc tích lũy kiến thức tài chính thực tế lâu dài."
        },
        {
          id: 12,
          text: "Bạn đồng ý ký hợp đồng bảo hiểm nhân thọ với mức phí đóng hàng năm lên tới 30% thu nhập do nể nang người quen tư vấn.",
          answer: "A",
          explanation: "Đây là cái hố mua sản phẩm tài chính sai quy cách (Hiện trạng - A), gây áp lực dòng tiền đè nặng hàng năm và tiềm ẩn rủi ro phá vỡ hợp đồng giữa chừng do quá tải chi phí."
        },
        {
          id: 13,
          text: "Sử dụng quy tắc 'Suy nghĩ 72 giờ' trước khi quyết định mua bất kỳ món đồ công nghệ đắt tiền nào không nằm trong kế hoạch.",
          answer: "P",
          explanation: "Quy tắc 72 giờ chỉ là một giải pháp tâm lý (Path - P) để ngăn chặn hành vi mua sắm bốc đồng. Đích đến (B) là thói quen chi tiêu thông thái và làm chủ ham muốn."
        },
        {
          id: 14,
          text: "Thu nhập của bạn tăng gấp đôi sau 3 năm cống hiến nhưng số tiền tiết kiệm được vẫn bằng 0 do thói quen nâng cấp lối sống tương ứng.",
          answer: "A",
          explanation: "Đây là cái hố lạm phát lối sống (Hiện trạng - A), thu nhập tăng bao nhiêu tiêu bấy nhiêu khiến bạn mãi mãi kẹt trong guồng quay cơm áo gạo tiền không thể tích lũy."
        },
        {
          id: 15,
          text: "Trở thành người bảo trợ tài chính, tự tin hỗ trợ bố mẹ già yếu có dịch vụ chăm sóc y tế chất lượng cao mà không ảnh hưởng đến dòng tiền gia đình.",
          answer: "B",
          explanation: "Đây là đích đến mục tiêu tài chính hiếu nghĩa đầy nhân văn (Đích đến - B) ở tương lai - kết quả của cả quá trình tích lũy và hoạch định tài chính xuất sắc."
        }
      ],
      3: [
        {
          id: 16,
          text: "Đăng ký mua chứng chỉ quỹ mở cổ phiếu định kỳ hàng tháng thông qua ứng dụng đầu tư tự động.",
          answer: "P",
          explanation: "Mua chứng chỉ quỹ chỉ là hành động đầu tư tích lũy định kỳ (Path - P). Đích đến (B) là sự tăng trưởng bền vững của tài sản ròng trong dài hạn để nghỉ hưu an nhàn."
        },
        {
          id: 17,
          text: "Bạn đi vay tiền nóng lãi suất cao để đầu tư vào các dự án đa cấp cam kết lợi nhuận 30%/tháng với mong muốn đổi đời nhanh chóng.",
          answer: "A",
          explanation: "Ham muốn làm giàu nhanh dẫn đến hành vi mạo hiểm cực độ là cái hố lòng tham tài chính (Hiện trạng - A), trực tiếp đưa bạn vào cảnh nợ nần chồng chất."
        },
        {
          id: 18,
          text: "Gia đình bạn tuyệt đối an toàn trước mọi biến cố sức khỏe lớn nhờ có danh mục bảo hiểm sức khỏe được thiết kế tối ưu.",
          answer: "B",
          explanation: "Đây là trạng thái được bảo vệ tài chính hoàn hảo (Đích đến - B) trước rủi ro y tế lớn - cái đích của việc chuyển giao rủi ro thông minh cho bên thứ ba."
        },
        {
          id: 19,
          text: "Tham khảo ý kiến của chuyên gia hoạch định tài chính độc lập để tái cấu trúc lại toàn bộ các khoản nợ và danh mục đầu tư.",
          answer: "P",
          explanation: "Tham khảo chuyên gia chỉ là hành động tìm giải pháp và kiến thức chuyên môn (Path - P). Đích đến (B) là một sức khỏe tài chính lành mạnh và bền vững."
        },
        {
          id: 20,
          text: "Bạn chỉ giữ tiền mặt trong két sắt nhà mình vì lo sợ ngân hàng sụp đổ, khiến tiền bị mất giá liên tục do lạm phát.",
          answer: "A",
          explanation: "Đây là cái hố nỗi sợ tài chính thiếu kiến thức (Hiện trạng - A), giữ tiền mặt hờ hững làm mất cơ hội sinh lời và khiến tài sản bị xói mòn âm thầm bởi lạm phát."
        },
        {
          id: 21,
          text: "Duy trì số dư tài khoản thanh toán tối thiểu bằng 3 tháng chi phí sinh hoạt cố định để thanh toán các hóa đơn tự động.",
          answer: "P",
          explanation: "Duy trì số dư tối thiểu chỉ là giải pháp vận hành dòng tiền (Path - P). Đích đến (B) là sự tiện lợi, trơn tru của cuộc sống và không bị gián đoạn dịch vụ."
        },
        {
          id: 22,
          text: "Bạn hoàn toàn tự do lựa chọn làm công việc mình yêu thích mà không phải lo nghĩ về tiền lương hàng tháng để trang trải cuộc sống.",
          answer: "B",
          explanation: "Đây là trạng thái tự do lựa chọn cuộc sống (Đích đến - B) - cái đích tối thượng của hành trình tự do tài chính. Nó không phải là một con số cụ thể mà là sự tự do tâm lý."
        },
        {
          id: 23,
          text: "Thiết lập hệ thống tự động trích 10% lương chuyển thẳng vào ví đầu tư mua vàng vật chất tích lũy định kỳ hàng tháng.",
          answer: "P",
          explanation: "Tự động trích lương mua vàng chỉ là một hành động/quy trình tích lũy tài sản an toàn (Path - P). Đích đến (B) là sự bảo toàn giá trị tài sản ròng và phòng ngừa rủi ro lạm phát."
        },
        {
          id: 24,
          text: "Bạn thường xuyên đứng ra bảo lãnh vay nợ ngân hàng cho người thân mà không đánh giá năng lực trả nợ của họ chỉ vì nể tình cảm.",
          answer: "A",
          explanation: "Đây là cái hố ranh giới tài chính và tình cảm bị lu mờ (Hiện trạng - A), đưa bản thân vào rủi ro gánh nợ thay cực kỳ lớn có thể phá hủy hoàn toàn kế hoạch tài chính."
        },
        {
          id: 25,
          text: "Tài sản ròng cá nhân tăng trưởng liên tục và bền vững với tốc độ 15% mỗi năm bất chấp các biến động của thị trường tài chính.",
          answer: "B",
          explanation: "Đây là kết quả tăng trưởng tài sản lý tưởng (Đích đến - B) ở tương lai - đích đến thành công của chiến lược phân bổ tài sản đa dạng chứ không phải nhờ may mắn."
        },
        {
          id: 26,
          text: "Đăng ký khóa học về quản trị tài chính cá nhân để học cách lập bảng cân đối tài sản và phân biệt các loại tài sản, tiêu sản.",
          answer: "P",
          explanation: "Đăng ký khóa học chỉ là hành động đầu tư vào tri thức (Path - P). Đích đến (B) là tư duy tài chính thông thái, biết cách bắt tiền làm việc cho mình dài hạn."
        },
        {
          id: 27,
          text: "Bạn mua một chiếc xe hơi trả góp vượt quá năng lực chi trả chỉ để lấy danh tiếng với đối tác, khiến dòng tiền hàng tháng luôn âm nặng.",
          answer: "A",
          explanation: "Đây là cái hố lạm dụng đòn bẩy mua tiêu sản để khỏa lấp sĩ diện (Hiện trạng - A), khiến bạn bị mắc kẹt trong cái bẫy nợ nần và mất đi cơ hội đầu tư sinh lời."
        },
        {
          id: 28,
          text: "Gia đình bạn sở hữu căn nhà mơ ước đã được thanh toán 100% giá trị, không còn bất kỳ áp lực trả nợ ngân hàng nào hàng tháng.",
          answer: "B",
          explanation: "Đây là trạng thái sở hữu tài sản an cư vững chắc (Đích đến - B) - đích đến an cư lạc nghiệp của mọi gia đình. Nó là cái đích tự do nợ nần, không phải hành động mua nhà."
        },
        {
          id: 29,
          text: "Thực hiện việc ghi chép lại toàn bộ các hóa đơn mua sắm trong siêu thị vào một file Excel phân loại chi tiết hàng tuần.",
          answer: "P",
          explanation: "Ghi chép hóa đơn chỉ là một quy trình hành động thu thập số liệu (Path - P). Đích đến (B) là thói quen thấu hiểu chi tiết hành vi tiêu dùng để tối ưu hóa ngân sách."
        },
        {
          id: 30,
          text: "Bạn thường xuyên cho bạn bè vay tiền không giấy tờ biên nhận chỉ vì ngại mở lời về thủ tục pháp lý.",
          answer: "A",
          explanation: "Đây là cái hố quản lý cho vay thiếu chuyên nghiệp (Hiện trạng - A), thường dẫn đến việc mất cả tiền lẫn bạn khi có tranh chấp phát sinh ở tương lai do thiếu bằng chứng pháp lý."
        }
      ]
    }
  }
};

// Nếu chạy trong môi trường Node.js (để test hoặc build), hỗ trợ export.
if (typeof module !== "undefined" && module.exports) {
  module.exports = QUIZ_DATA;
}
