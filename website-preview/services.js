// Stable IDs keep searches, details and enquiries aligned across languages.
// Tile numbers start at zero. For a repair, the next tile shows the result.
const services = [
  {
    "id": "full-resole",
    "category": "shoe",
    "en": {
      "name": "Full resole",
      "summary": "The sole is worn through or cracked from heel to toe.",
      "options": [
        "Replace the entire outsole.",
        "Match the new sole to the original shape and thickness."
      ],
      "materials": "Leather or rubber, depending on the shoe’s construction.",
      "timing": "We’ll check how the sole is attached before estimating the time."
    },
    "th": {
      "name": "เปลี่ยนพื้นเต็มแผ่น",
      "summary": "พื้นรองเท้าสึกจนทะลุหรือแตกร้าวตลอดทั้งแผ่น",
      "options": [
        "เปลี่ยนพื้นรองเท้าชั้นนอกทั้งแผ่น",
        "ปรับรูปทรงและความหนาของพื้นใหม่ให้ใกล้เคียงของเดิม"
      ],
      "materials": "พื้นหนังหรือยางตามโครงสร้างรองเท้า",
      "timing": "ขอเช็กวิธีประกอบพื้นรองเท้าเดิมก่อนประเมินระยะเวลาซ่อม"
    },
    "keywords": "full sole replacement resoling พื้นรองเท้าใหม่ เปลี่ยนพื้นรองเท้า",
    "sheet": "soles",
    "tile": 0
  },
  {
    "id": "half-soles",
    "category": "shoe",
    "en": {
      "name": "Half soles & grip",
      "summary": "The front of the sole feels thin or slippery.",
      "options": [
        "Replace worn rubber under the front of the shoe.",
        "Add a thin protective layer over a leather sole."
      ],
      "materials": "Textured rubber cut to fit the forefoot.",
      "timing": "Timing depends on how much of the original sole needs repair."
    },
    "th": {
      "name": "เสริมพื้นส่วนหน้า",
      "summary": "พื้นรองเท้าช่วงหน้าเท้าสึกบางหรือเดินแล้วลื่น",
      "options": [
        "เปลี่ยนยางรองพื้นส่วนหน้าที่สึก",
        "เสริมยางบาง ๆ เพื่อปกป้องพื้นหนัง"
      ],
      "materials": "ยางกันลื่นตัดให้พอดีกับพื้นรองเท้าส่วนหน้า",
      "timing": "ระยะเวลาขึ้นอยู่กับสภาพพื้นเดิมและส่วนที่ต้องซ่อมก่อนเสริมยาง"
    },
    "keywords": "half sole front soles anti slip protection กันลื่น ครึ่งพื้น",
    "sheet": "soles",
    "tile": 2
  },
  {
    "id": "heel-repair",
    "category": "shoe",
    "en": {
      "name": "Heel repair",
      "summary": "One side of the heel has worn down more than the other.",
      "options": [
        "Replace the worn rubber heel cap.",
        "Build up and level an uneven heel."
      ],
      "materials": "Rubber heel caps and leather lifts where needed.",
      "timing": "We’ll check whether the heel needs rebuilding or just a new cap."
    },
    "th": {
      "name": "ซ่อมส้นรองเท้า",
      "summary": "ส้นรองเท้าสึกเอียงจนเดินไม่ถนัด",
      "options": [
        "เปลี่ยนยางรองส้นที่สึก",
        "เสริมส้นส่วนที่สึกแล้วปรับระดับให้เสมอกัน"
      ],
      "materials": "ยางรองส้นและแผ่นหนังเสริมส้นตามความจำเป็น",
      "timing": "ขอเช็กก่อนว่าต้องเสริมส้นหรือเปลี่ยนเฉพาะยางรองส้น"
    },
    "keywords": "heels heel block stack replacement เปลี่ยนส้น",
    "sheet": "soles",
    "tile": 4
  },
  {
    "id": "heels",
    "category": "shoe",
    "en": {
      "name": "High heel repairs",
      "summary": "A heel tip is missing, loose or clicking as you walk.",
      "options": [
        "Replace worn or missing heel tips.",
        "Check a loose heel and secure it where possible."
      ],
      "materials": "Heel tips matched to the pin size and shape of the heel.",
      "timing": "Timing depends on the condition of the pin and the fit of the tip."
    },
    "th": {
      "name": "ซ่อมรองเท้าส้นสูง",
      "summary": "ยางปลายส้นหลุด โยก หรือมีเสียงดังเวลาเดิน",
      "options": [
        "เปลี่ยนยางปลายส้นที่สึกหรือหลุดหาย",
        "ตรวจและยึดส้นที่โยกให้แน่นหากซ่อมได้"
      ],
      "materials": "ยางปลายส้นที่เข้ากับขนาดแกนและรูปทรงส้นรองเท้า",
      "timing": "ระยะเวลาขึ้นอยู่กับสภาพแกนส้นและขนาดยางปลายส้นที่ต้องใช้"
    },
    "keywords": "high heels pin stiletto tip heels เปลี่ยนยางส้นสูง",
    "sheet": "soles",
    "tile": 6
  },
  {
    "id": "sneakers",
    "category": "shoe",
    "en": {
      "name": "Sneaker & running shoe repairs",
      "summary": "The sole is lifting at the toe or peeling along the sides.",
      "options": [
        "Rebond a loose toe or side strip.",
        "Reattach a separated sole if the base is still sound."
      ],
      "materials": "Adhesive selected for the upper and sole materials.",
      "timing": "We’ll allow for preparation and curing after checking the sole."
    },
    "th": {
      "name": "ซ่อมรองเท้าผ้าใบและรองเท้าวิ่ง",
      "summary": "พื้นรองเท้าอ้าออกตรงปลายเท้าหรือขอบยางด้านข้างลอก",
      "options": [
        "ติดกาวส่วนปลายหรือขอบยางที่ลอก",
        "ติดพื้นรองเท้าที่หลุดกลับเข้าที่หากเนื้อวัสดุยังแข็งแรง"
      ],
      "materials": "กาวที่เหมาะกับวัสดุของตัวรองเท้าและพื้นรองเท้า",
      "timing": "หลังตรวจสภาพพื้น ช่างจะประเมินเวลาเตรียมผิวและรอให้กาวเซตตัว"
    },
    "keywords": "running shoes trainers sneakers fashion footwear fashion shoes foam soles foam-soled sole separation repair รองเท้าวิ่ง สนีกเกอร์ รองเท้าผ้าใบ รองเท้าแฟชั่น รองเท้าพื้นโฟม",
    "sheet": "soles",
    "tile": 8
  },
  {
    "id": "climbing",
    "category": "shoe",
    "en": {
      "name": "Climbing shoe resole",
      "summary": "The rubber at the toe is thinning or losing its edge.",
      "options": [
        "Replace worn climbing rubber under the forefoot.",
        "Check whether the rubber around the toe also needs repair."
      ],
      "materials": "Climbing rubber suited to the shoe’s shape and thickness.",
      "timing": "We’ll confirm availability and timing after inspecting the toe."
    },
    "th": {
      "name": "เปลี่ยนพื้นรองเท้าปีนผา",
      "summary": "ยางบริเวณปลายเท้าสึกบางหรือขอบยางเริ่มมน",
      "options": [
        "เปลี่ยนยางพื้นรองเท้าปีนผาช่วงหน้าเท้า",
        "ตรวจขอบยางที่หุ้มปลายเท้าว่าต้องซ่อมร่วมด้วยหรือไม่"
      ],
      "materials": "ยางสำหรับรองเท้าปีนผาที่มีรูปทรงและความหนาเหมาะกับรองเท้า",
      "timing": "ขอตรวจสภาพปลายรองเท้าและเช็กยางที่มีก่อนยืนยันว่ารับงานได้และใช้เวลากี่วัน"
    },
    "keywords": "rock climbing shoes bouldering resoling ปีนหน้าผา",
    "sheet": "soles",
    "tile": 10
  },
  {
    "id": "glue-stitch",
    "category": "shoe",
    "en": {
      "name": "Glue & stitch",
      "summary": "The sole has come loose or its stitching has unravelled.",
      "options": [
        "Clean and rebond the separated surfaces.",
        "Reinforce the sole with stitching where the design allows."
      ],
      "materials": "Shoe adhesive and durable thread matched to the sole.",
      "timing": "Usually about a week, subject to inspection."
    },
    "th": {
      "name": "ติดกาวและเย็บพื้น",
      "summary": "พื้นรองเท้าหลุดหรือตะเข็บที่ยึดพื้นเริ่มลุ่ย",
      "options": [
        "ทำความสะอาดผิววัสดุแล้วติดกาวใหม่",
        "เย็บยึดพื้นเพิ่มหากโครงสร้างรองเท้าเอื้ออำนวย"
      ],
      "materials": "กาวและด้ายเย็บรองเท้าที่เหมาะกับพื้นแต่ละชนิด",
      "timing": "โดยทั่วไปประมาณ 1 สัปดาห์ ขึ้นอยู่กับผลการตรวจสภาพรองเท้า"
    },
    "keywords": "gluing loose shoe sole regluing stitch stitching พื้นอ้า กาวหลุด",
    "sheet": "leather",
    "tile": 0
  },
  {
    "id": "polish",
    "category": "shoe",
    "en": {
      "name": "Shoe polishing",
      "summary": "Smooth leather looks dull or has light scuffs.",
      "options": [
        "Condition the leather and even out light scuffs.",
        "Buff the toes and heels for a more defined shine."
      ],
      "materials": "Leather cream and wax suited to the colour and finish.",
      "timing": "Timing depends on the state of the leather and the shine you prefer."
    },
    "th": {
      "name": "ขัดเงารองเท้า",
      "summary": "รองเท้าหนังเรียบดูหมองหรือมีรอยถลอกเล็กน้อย",
      "options": [
        "บำรุงหนังและเกลี่ยสีบริเวณรอยถลอกเล็ก ๆ",
        "ขัดเน้นปลายรองเท้าและส้นให้เงาขึ้น"
      ],
      "materials": "ครีมบำรุงและแว็กซ์ที่เข้ากับสีและผิวสัมผัสของหนัง",
      "timing": "ระยะเวลาขึ้นอยู่กับสภาพหนังและระดับความเงาที่ต้องการ"
    },
    "keywords": "shoe polish shine ขัดรองเท้า",
    "sheet": "leather",
    "tile": 2
  },
  {
    "id": "shoe-cleaning",
    "category": "shoe",
    "en": {
      "name": "Shoe cleaning",
      "summary": "Dirt and stains have built up on the uppers or sole edges.",
      "options": [
        "Clean the uppers using a method suited to the material.",
        "Treat marks around the sole edges and seams."
      ],
      "materials": "Brushes and cleaners selected for leather, suede or fabric.",
      "timing": "Drying time varies with the material and the depth of the stains."
    },
    "th": {
      "name": "ทำความสะอาดรองเท้า",
      "summary": "มีคราบสกปรกสะสมบนตัวรองเท้าหรือตามขอบพื้น",
      "options": [
        "ทำความสะอาดตัวรองเท้าตามชนิดวัสดุ",
        "ขจัดคราบเฉพาะจุดตามขอบพื้นและตะเข็บ"
      ],
      "materials": "แปรงและน้ำยาที่เหมาะกับหนังเรียบ หนังกลับ หรือผ้า",
      "timing": "ระยะเวลาทำความสะอาดและผึ่งให้แห้งขึ้นอยู่กับวัสดุและความฝังลึกของคราบ"
    },
    "keywords": "wash washing stains sneakers suede trainers ซักรองเท้า รองเท้าผ้าใบ รองเท้าหนังกลับ",
    "sheet": "leather",
    "tile": 4
  },
  {
    "id": "shoe-dye",
    "category": "shoe",
    "en": {
      "name": "Shoe dyeing",
      "summary": "The colour has faded or you’d like a new shade.",
      "options": [
        "Refresh faded areas to match the original colour.",
        "Explore a colour change after testing the leather."
      ],
      "materials": "Leather dyes or pigments selected after a patch test.",
      "timing": "We’ll estimate the time after testing how the leather takes colour."
    },
    "th": {
      "name": "ย้อมสีรองเท้า",
      "summary": "สีรองเท้าซีดจางหรืออยากเปลี่ยนเป็นสีใหม่",
      "options": [
        "เติมสีส่วนที่ซีดให้ใกล้เคียงกับสีเดิม",
        "ทดสอบหนังเพื่อดูว่าสามารถเปลี่ยนเป็นสีใดได้บ้าง"
      ],
      "materials": "สีย้อมหรือสีเคลือบหนังที่ผ่านการทดสอบบนจุดเล็ก ๆ",
      "timing": "ประเมินระยะเวลาได้หลังทดสอบว่าหนังรับสีได้ดีเพียงใด"
    },
    "keywords": "dye color colour change recolour ทำสี เปลี่ยนสี",
    "sheet": "leather",
    "tile": 6
  },
  {
    "id": "shoe-patch",
    "category": "shoe",
    "en": {
      "name": "Leather patching",
      "summary": "The lining has worn through or the upper has a small tear.",
      "options": [
        "Patch the lining where the heel rubs.",
        "Reinforce a torn area of the upper with leather."
      ],
      "materials": "Leather matched as closely as possible in colour and texture.",
      "timing": "Timing depends on the size and position of the tear."
    },
    "th": {
      "name": "ปะหนังรองเท้า",
      "summary": "ซับในสึกทะลุหรือตัวรองเท้ามีรอยฉีกเล็ก ๆ",
      "options": [
        "ปะซับในบริเวณที่เสียดสีกับส้นเท้า",
        "เสริมหนังบริเวณรอยฉีกบนตัวรองเท้า"
      ],
      "materials": "หนังที่มีสีและผิวสัมผัสใกล้เคียงของเดิมมากที่สุด",
      "timing": "ระยะเวลาขึ้นอยู่กับขนาดและตำแหน่งของรอยฉีก"
    },
    "keywords": "tear patch leather shoe lining ซ่อมซับใน ขาด",
    "sheet": "leather",
    "tile": 8
  },
  {
    "id": "insoles",
    "category": "shoe",
    "en": {
      "name": "Insole replacement",
      "summary": "The insole is peeling, worn flat or uncomfortable.",
      "options": [
        "Replace a worn or lifting insole cover.",
        "Fit a new insole to the shape of the shoe."
      ],
      "materials": "Leather or cushioned insoles, depending on the space inside.",
      "timing": "We’ll check the fit and available materials before estimating the time."
    },
    "th": {
      "name": "เปลี่ยนแผ่นรองเท้า",
      "summary": "แผ่นรองด้านในลอก ยุบตัว หรือใส่แล้วไม่สบายเท้า",
      "options": [
        "เปลี่ยนผิวหุ้มแผ่นรองที่สึกหรือลอก",
        "ตัดแผ่นรองใหม่ให้พอดีกับรูปทรงภายในรองเท้า"
      ],
      "materials": "แผ่นรองหนังหรือแผ่นรองเสริมความนุ่มตามพื้นที่ในรองเท้า",
      "timing": "ขอเช็กขนาดและวัสดุที่มีก่อนประเมินระยะเวลา"
    },
    "keywords": "inner soles replace insoles แผ่นรองใน",
    "sheet": "leather",
    "tile": 10
  },
  {
    "id": "shoe-parts",
    "category": "shoe",
    "en": {
      "name": "Shoe part replacement",
      "summary": "A buckle has snapped or an eyelet has pulled loose.",
      "options": [
        "Replace a broken buckle or loose stud.",
        "Refit or replace damaged lace eyelets."
      ],
      "materials": "Hardware matched to the size and finish of the original.",
      "timing": "Timing depends on whether a matching part is in stock."
    },
    "th": {
      "name": "เปลี่ยนอะไหล่รองเท้า",
      "summary": "หัวเข็มขัดรองเท้าหักหรือตาไก่ร้อยเชือกหลุด",
      "options": [
        "เปลี่ยนหัวเข็มขัดที่หักหรือหมุดที่หลวม",
        "ย้ำหรือเปลี่ยนตาไก่ร้อยเชือกที่ชำรุด"
      ],
      "materials": "อะไหล่ที่มีขนาดและสีผิวใกล้เคียงของเดิม",
      "timing": "ระยะเวลาขึ้นอยู่กับว่ามีอะไหล่ที่เข้ากันได้พร้อมใช้หรือไม่"
    },
    "keywords": "replace parts buckles shoe buckle fasteners studs",
    "sheet": "parts",
    "tile": 0
  },
  {
    "id": "bag",
    "category": "bag",
    "en": {
      "name": "Full bag restoration",
      "summary": "Worn corners, deep scratches or scuffed leather?",
      "options": [
        "Assess the leather, handles, seams and hardware together.",
        "Repair worn areas and blend the colour and finish across the bag."
      ],
      "materials": "Leather filler and a matching finish.",
      "timing": "We estimate the time after checking the extent of the damage."
    },
    "th": {
      "name": "ฟื้นฟูกระเป๋าทั้งใบ",
      "summary": "มุมกระเป๋าสึก หนังเป็นรอยลึกหรือถลอกใช่ไหม?",
      "options": [
        "ตรวจสภาพหนัง หูหิ้ว ตะเข็บ และอะไหล่ทั้งใบ",
        "ซ่อมจุดที่สึกและปรับสีผิวหนังให้กลมกลืนทั่วทั้งใบ"
      ],
      "materials": "วัสดุอุดรอยหนังและสีเคลือบที่เข้ากับหนังเดิม",
      "timing": "ช่างจะประเมินเวลาหลังตรวจดูความเสียหาย"
    },
    "keywords": "handbag restoration full leather repair scratches รีสโตร์ ซ่อมมุม",
    "sheet": "bag",
    "tile": 0
  },
  {
    "id": "edge-sealing",
    "category": "bag",
    "en": {
      "name": "Edge sealing",
      "summary": "Is the coating on your bag or strap cracking or peeling?",
      "options": [
        "Touch up small gaps in the edge coating.",
        "Remove peeling edge paint and reseal the edge."
      ],
      "materials": "Flexible edge paint matched to the leather.",
      "timing": "Timing depends on the length of the edge and drying between coats."
    },
    "th": {
      "name": "ซ่อมขอบหนัง",
      "summary": "สีขอบกระเป๋าหรือสายสะพายแตกลอกใช่ไหม?",
      "options": [
        "แต้มสีขอบเฉพาะจุดที่หลุด",
        "ลอกสีขอบที่เสื่อมออกแล้วเคลือบขอบใหม่"
      ],
      "materials": "สีทาขอบหนังชนิดยืดหยุ่นในเฉดที่เข้ากับหนังเดิม",
      "timing": "ขึ้นอยู่กับความยาวของขอบและเวลารอให้สีแต่ละชั้นแห้ง"
    },
    "keywords": "sealant peeling edges edge paint piping ขอบลอก",
    "sheet": "bags",
    "tile": 0
  },
  {
    "id": "handles",
    "category": "bag",
    "en": {
      "name": "Handle repair",
      "summary": "Are the handles fraying or pulling away from the bag?",
      "options": [
        "Reinforce loose handle attachments.",
        "Make new handles to the original or preferred length."
      ],
      "materials": "Matching leather, reinforcement and thread.",
      "timing": "We estimate the time after checking the handles and leather supply."
    },
    "th": {
      "name": "ซ่อมหูกระเป๋า",
      "summary": "หูหิ้วเริ่มรุ่ยหรือหลุดจากตัวกระเป๋าใช่ไหม?",
      "options": [
        "เย็บเสริมจุดยึดหูหิ้วที่หลวม",
        "ทำหูหิ้วใหม่ตามความยาวเดิมหรือขนาดที่ต้องการ"
      ],
      "materials": "หนังที่เข้ากับของเดิม วัสดุเสริมความแข็งแรง และด้าย",
      "timing": "ช่างจะประเมินเวลาหลังตรวจหูหิ้วและเช็กว่ามีหนังที่เหมาะสมหรือไม่"
    },
    "keywords": "handbag handles alteration length replacement หูหิ้ว เปลี่ยนหูกระเป๋า",
    "sheet": "bags",
    "tile": 2
  },
  {
    "id": "straps",
    "category": "bag",
    "en": {
      "name": "Strap repair",
      "summary": "Is your shoulder strap damaged or the wrong length?",
      "options": [
        "Repair the strap ends or adjust the length.",
        "Make a replacement strap to fit your bag."
      ],
      "materials": "Leather or webbing, thread and compatible fittings.",
      "timing": "Timing depends on the alteration and availability of matching parts."
    },
    "th": {
      "name": "ซ่อมสายกระเป๋า",
      "summary": "สายสะพายชำรุด สั้นไป หรือยาวไปใช่ไหม?",
      "options": [
        "ซ่อมปลายสายหรือปรับความยาว",
        "ทำสายสะพายเส้นใหม่ให้พอดีกับกระเป๋า"
      ],
      "materials": "หนังหรือสายผ้าทอ ด้าย และอะไหล่ที่เข้ากันได้",
      "timing": "ขึ้นอยู่กับจุดที่ต้องแก้และความพร้อมของอะไหล่"
    },
    "keywords": "handbag straps length shortening extend strap alteration สายสะพาย สายขาด เปลี่ยนสาย",
    "sheet": "bags",
    "tile": 4
  },
  {
    "id": "hardware",
    "category": "bag",
    "en": {
      "name": "Hardware replacement",
      "summary": "A broken clasp, loose buckle or missing rivet?",
      "options": [
        "Refit loose rivets or rings.",
        "Replace a damaged clasp, buckle or strap hook."
      ],
      "materials": "Metal fittings selected by size and finish.",
      "timing": "We confirm timing once we find a compatible fitting."
    },
    "th": {
      "name": "เปลี่ยนอะไหล่กระเป๋า",
      "summary": "ตัวล็อกเสีย หัวเข็มขัดหลวม หรือหมุดหลุดใช่ไหม?",
      "options": [
        "ยึดหมุดหรือห่วงที่หลวมให้แน่น",
        "เปลี่ยนตัวล็อก หัวเข็มขัด หรือตะขอสายสะพายที่ชำรุด"
      ],
      "materials": "อะไหล่โลหะที่มีขนาดและสีใกล้เคียงของเดิม",
      "timing": "ช่างจะแจ้งระยะเวลาเมื่อหาอะไหล่ที่ใช้ร่วมกันได้"
    },
    "keywords": "clasp lock buckles hardware replacement metal ตะขอ",
    "sheet": "bags",
    "tile": 6
  },
  {
    "id": "bag-patch",
    "category": "bag",
    "en": {
      "name": "Bag tear repair",
      "summary": "Has the leather torn or worn through in one spot?",
      "options": [
        "Reinforce a split from behind.",
        "Fit a leather patch over a hole or tear."
      ],
      "materials": "Matching leather and a backing for support.",
      "timing": "We check the size and position of the tear before estimating."
    },
    "th": {
      "name": "ปะรอยขาด",
      "summary": "หนังกระเป๋าฉีกหรือสึกจนเป็นรูใช่ไหม?",
      "options": [
        "เสริมด้านหลังรอยฉีกให้แข็งแรง",
        "ปะรูหรือรอยขาดด้วยแผ่นหนัง"
      ],
      "materials": "หนังที่เข้ากับของเดิมและวัสดุรองด้านหลัง",
      "timing": "ช่างจะดูขนาดและตำแหน่งของรอยขาดก่อนประเมินเวลา"
    },
    "keywords": "patching tears handbag hole หนังขาด",
    "sheet": "bags",
    "tile": 8
  },
  {
    "id": "colour",
    "category": "bag",
    "en": {
      "name": "Colour restoration",
      "summary": "Has the colour faded or rubbed off the leather?",
      "options": [
        "Touch up small areas of colour loss.",
        "Refresh faded leather panels for a more even tone."
      ],
      "materials": "Leather colour and finish suited to the surface.",
      "timing": "We estimate the time after checking the finish and matching the colour."
    },
    "th": {
      "name": "ฟื้นฟูสีหนัง",
      "summary": "สีหนังซีดจางหรือหลุดจากการเสียดสีใช่ไหม?",
      "options": [
        "แต้มสีเฉพาะจุดที่สีหลุด",
        "ทำสีแผ่นหนังที่ซีดให้ดูสม่ำเสมอขึ้น"
      ],
      "materials": "สีและน้ำยาเคลือบที่เหมาะกับผิวหนังของกระเป๋า",
      "timing": "ช่างจะประเมินเวลาหลังตรวจผิวหนังและเทียบสี"
    },
    "keywords": "color restoration leather dye recolouring ทำสี ย้อมสี",
    "sheet": "bags",
    "tile": 10
  },
  {
    "id": "loops",
    "category": "bag",
    "en": {
      "name": "Side loop repair",
      "summary": "Is the loop holding your strap ring starting to tear?",
      "options": [
        "Reinforce a loose loop at the side seam.",
        "Make a replacement loop for the strap ring."
      ],
      "materials": "Matching leather or webbing and strong thread.",
      "timing": "Timing depends on how the loop attaches to the bag."
    },
    "th": {
      "name": "ซ่อมหูยึดสาย",
      "summary": "หูยึดห่วงสายสะพายข้างกระเป๋าเริ่มฉีกใช่ไหม?",
      "options": [
        "เย็บเสริมหูยึดที่หลวมตรงตะเข็บข้าง",
        "ทำหูยึดห่วงสายสะพายใหม่แทนชิ้นเดิม"
      ],
      "materials": "หนังหรือสายผ้าทอที่เข้ากับของเดิมและด้ายเนื้อเหนียว",
      "timing": "ขึ้นอยู่กับวิธียึดหูเข้ากับตัวกระเป๋า"
    },
    "keywords": "side loops replacement strap d ring tabs เปลี่ยนหูยึด",
    "sheet": "details",
    "tile": 0
  },
  {
    "id": "zips",
    "category": "bag",
    "en": {
      "name": "Zip repair",
      "summary": "Does your zip stick or split open after you close it?",
      "options": [
        "Realign or replace a worn slider.",
        "Replace the full zip if the teeth or tape are damaged."
      ],
      "materials": "A matching slider or a complete zip and thread.",
      "timing": "We check whether the slider alone needs replacing before estimating."
    },
    "th": {
      "name": "ซ่อมซิปกระเป๋า",
      "summary": "ซิปรูดยากหรือรูดปิดแล้วแยกออกใช่ไหม?",
      "options": [
        "จัดหัวซิปให้เข้าร่องหรือเปลี่ยนหัวซิปที่สึก",
        "เปลี่ยนซิปทั้งเส้นหากฟันซิปหรือผ้าซิปเสียหาย"
      ],
      "materials": "หัวซิปที่เข้ากันได้ หรือซิปทั้งเส้นและด้าย",
      "timing": "ช่างจะดูก่อนว่าเปลี่ยนแค่หัวซิปได้ไหม แล้วจึงประเมินเวลา"
    },
    "keywords": "zipper zip repair slider pull zips realignment เปลี่ยนซิป หัวซิป ซิบ",
    "sheet": "details",
    "tile": 2
  },
  {
    "id": "care",
    "category": "bag",
    "en": {
      "name": "Bag cleaning",
      "summary": "Has everyday use left marks or dirt on your bag?",
      "options": [
        "Treat individual marks where the material allows.",
        "Clean the exterior and condition suitable leather."
      ],
      "materials": "Cleaners and conditioners chosen for the material.",
      "timing": "Timing depends on the material, the marks and drying time."
    },
    "th": {
      "name": "ทำความสะอาดกระเป๋า",
      "summary": "กระเป๋ามีคราบหรือรอยเปื้อนจากการใช้งานใช่ไหม?",
      "options": [
        "ดูแลคราบเฉพาะจุดตามชนิดวัสดุ",
        "ทำความสะอาดด้านนอกและบำรุงหนังหากเหมาะสม"
      ],
      "materials": "น้ำยาทำความสะอาดและบำรุงที่เหมาะกับวัสดุ",
      "timing": "ขึ้นอยู่กับชนิดวัสดุ ลักษณะคราบ และเวลาที่ใช้ผึ่งให้แห้ง"
    },
    "keywords": "handbag wash leather care conditioning stain ซักกระเป๋า",
    "sheet": "details",
    "tile": 4
  },
  {
    "id": "stitching",
    "category": "bag",
    "en": {
      "name": "Bag stitching",
      "summary": "Are the seams opening or the stitches coming loose?",
      "options": [
        "Restitch open seams along the original stitch line.",
        "Reinforce stressed corners or strap attachments."
      ],
      "materials": "Thread matched to the original colour and thickness.",
      "timing": "We check the seam length and access to the lining before estimating."
    },
    "th": {
      "name": "เย็บซ่อมกระเป๋า",
      "summary": "ตะเข็บปริหรือด้ายเริ่มหลุดลุ่ยใช่ไหม?",
      "options": [
        "เย็บปิดตะเข็บที่ปริตามแนวฝีเข็มเดิม",
        "เย็บเสริมมุมกระเป๋าหรือจุดยึดสายที่รับน้ำหนัก"
      ],
      "materials": "ด้ายที่มีสีและขนาดใกล้เคียงของเดิม",
      "timing": "ช่างจะดูความยาวของตะเข็บและตรวจว่าต้องเปิดซับในหรือไม่ก่อนประเมินเวลา"
    },
    "keywords": "handbag sewing restitch seam threads เย็บหนัง",
    "sheet": "details",
    "tile": 6
  },
  {
    "id": "key",
    "category": "key",
    "en": {
      "name": "Standard key cutting",
      "summary": "Need a spare key for your home, office or letterbox?",
      "options": [
        "Bring the original so we can check the key profile.",
        "We can cut a spare if we have the right blank."
      ],
      "materials": "A key blank that matches the original.",
      "timing": "A standard key often takes under five minutes if the blank is in stock."
    },
    "th": {
      "name": "ตัดกุญแจทั่วไป",
      "summary": "อยากได้กุญแจสำรองสำหรับบ้าน ที่ทำงาน หรือตู้จดหมายใช่ไหม?",
      "options": [
        "นำกุญแจตัวจริงมาให้ช่างตรวจรูปแบบร่องกุญแจ",
        "หากมีกุญแจดิบที่ตรงรุ่น ช่างจะตัดดอกสำรองให้ได้"
      ],
      "materials": "กุญแจดิบที่มีขนาดและร่องตรงกับดอกเดิม",
      "timing": "กุญแจทั่วไปมักใช้เวลาไม่ถึง 5 นาที หากมีกุญแจดิบตรงรุ่นพร้อมตัด"
    },
    "keywords": "normal house duplicate keys spare key copy ทำกุญแจ ปั๊มกุญแจ",
    "sheet": "key",
    "tile": 0
  },
  {
    "id": "special-keys",
    "category": "key",
    "en": {
      "name": "Special key cutting",
      "summary": "Does your key have dimples or an unusual shape?",
      "options": [
        "Bring the original key for a compatibility check.",
        "Ask whether your key can be copied and what authorisation is needed."
      ],
      "materials": "A matching specialist blank for supported key types.",
      "timing": "We’ll check the key type and stock before giving a time estimate."
    },
    "th": {
      "name": "ตัดกุญแจแบบพิเศษ",
      "summary": "กุญแจมีรอยบุ๋มบนดอกหรือมีรูปทรงพิเศษใช่ไหม?",
      "options": [
        "นำกุญแจตัวจริงมาให้ช่างตรวจรุ่นที่รองรับ",
        "สอบถามว่าทำสำเนาได้หรือไม่และต้องใช้หลักฐานการอนุญาตอะไรบ้าง"
      ],
      "materials": "กุญแจดิบแบบพิเศษที่ตรงกับรุ่นที่รองรับ",
      "timing": "ช่างจะแจ้งระยะเวลาหลังตรวจรุ่นและเช็กว่ามีกุญแจดิบตรงรุ่นหรือไม่"
    },
    "keywords": "specialty keys duplicate keys dimple กุญแจหลุม",
    "sheet": "details",
    "tile": 8
  },
  {
    "id": "access-cards",
    "category": "key",
    "en": {
      "name": "Access cards & fobs",
      "summary": "Need a spare entry card or key fob for your building?",
      "options": [
        "Check with building management that you have permission to make a spare.",
        "Bring your original card or fob so we can check compatibility."
      ],
      "materials": "A compatible card or fob for supported systems.",
      "timing": "We can advise on timing once permission and compatibility are confirmed."
    },
    "th": {
      "name": "คีย์การ์ดและแท็กเข้าอาคาร",
      "summary": "ต้องการบัตรหรือพวงกุญแจสำหรับเข้าอาคารเพิ่มใช่ไหม?",
      "options": [
        "ตรวจสอบกับนิติบุคคลหรือผู้ดูแลอาคารว่าคุณได้รับอนุญาตให้ทำสำเนา",
        "นำบัตรหรือพวงกุญแจตัวจริงมาให้ช่างตรวจว่ารองรับหรือไม่"
      ],
      "materials": "บัตรหรือพวงกุญแจที่ใช้กับระบบของอาคารได้",
      "timing": "แจ้งเวลาได้หลังยืนยันสิทธิ์และตรวจสอบว่ารองรับระบบของอาคาร"
    },
    "keywords": "access card cards condo tag fobs บัตรผ่าน คีย์การ์ด แท็ก แท็กเข้าอาคาร",
    "sheet": "details",
    "tile": 9
  },
  {
    "id": "car-gate-remotes",
    "category": "key",
    "en": {
      "name": "Car & gate remotes",
      "summary": "Need a spare remote for your car or automatic gate?",
      "options": [
        "For a car, tell us the make, model and year. Ask what proof of ownership to bring.",
        "For a gate, bring a working remote or tell us the model number."
      ],
      "materials": "A remote that matches your vehicle or gate receiver.",
      "timing": "We’ll confirm timing once we’ve checked compatibility and stock."
    },
    "th": {
      "name": "รีโมตรถและประตูรั้ว",
      "summary": "ต้องการรีโมตสำรองสำหรับรถยนต์หรือประตูรั้วอัตโนมัติใช่ไหม?",
      "options": [
        "สำหรับรถยนต์ แจ้งยี่ห้อ รุ่น ปีของรถ และสอบถามว่าต้องนำหลักฐานความเป็นเจ้าของอะไรมาบ้าง",
        "สำหรับประตูรั้ว นำรีโมตที่ใช้งานได้มาด้วยหรือแจ้งเลขรุ่น"
      ],
      "materials": "รีโมตที่ใช้กับรถยนต์หรือตัวรับสัญญาณประตูรั้วของคุณได้",
      "timing": "ช่างจะแจ้งระยะเวลาหลังตรวจรุ่นที่รองรับและเช็กอะไหล่"
    },
    "keywords": "car key remote remotes fob vehicle autogate auto gate garage รีโมทประตู รีโมทประตูรั้ว รีโมทรถ รีโมตกุญแจรถยนต์ รีโมตประตู",
    "sheet": "remotes"
  },
  {
    "id": "battery-replacement",
    "category": "key",
    "en": {
      "name": "Battery replacement",
      "summary": "Does your remote only work at close range?",
      "options": [
        "Bring your remote or send a photo of the model number.",
        "Ask us to check which battery fits your remote."
      ],
      "materials": "The battery type depends on your remote model.",
      "timing": "Ask us about availability and timing for your model."
    },
    "th": {
      "name": "เปลี่ยนถ่านรีโมต",
      "summary": "ต้องเข้าไปใกล้ ๆ ถึงจะกดรีโมตได้ใช่ไหม?",
      "options": [
        "นำรีโมตมาที่ร้านหรือส่งรูปเลขรุ่นให้ช่างดู",
        "สอบถามชนิดถ่านที่ใช้กับรีโมตของคุณ"
      ],
      "materials": "ชนิดของถ่านขึ้นอยู่กับรุ่นของรีโมต",
      "timing": "แจ้งรุ่นเพื่อสอบถามว่ามีถ่านพร้อมเปลี่ยนหรือไม่และใช้เวลานานเท่าไร"
    },
    "keywords": "remote batteries key fob change dead weak cell เปลี่ยนถ่าน ถ่านหมด ถ่านอ่อน เปลี่ยนแบต แบตเตอรี่ รีโมทรถ",
    "sheet": "details",
    "tile": 10
  },
  {
    "id": "remote-repairs",
    "category": "key",
    "en": {
      "name": "Remote repairs & parts",
      "summary": "Is the case cracked or a button hard to press?",
      "options": [
        "Bring the remote and any loose parts, or send a photo of the damage.",
        "Tell us which buttons have stopped working."
      ],
      "materials": "Ask which replacement cases and buttons are available for your model.",
      "timing": "Timing depends on the damage and whether matching parts are available."
    },
    "th": {
      "name": "ซ่อมรีโมตและเปลี่ยนอะไหล่",
      "summary": "กรอบรีโมตแตกหรือปุ่มกดยากใช่ไหม?",
      "options": [
        "นำรีโมตและชิ้นส่วนที่หลุดมาด้วย หรือส่งรูปจุดที่เสียหายให้ช่างดู",
        "แจ้งช่างว่าปุ่มไหนกดแล้วไม่ทำงาน"
      ],
      "materials": "สอบถามว่ามีกรอบและปุ่มกดที่ใช้กับรุ่นของคุณได้หรือไม่",
      "timing": "ขึ้นอยู่กับความเสียหายและอะไหล่ที่มีตรงรุ่น"
    },
    "keywords": "remote repair key fob shell casing button pad broken spare parts ซ่อมรีโมท เปลี่ยนกรอบ กรอบกุญแจ ปุ่มกด อะไหล่",
    "sheet": "details",
    "tile": 11
  }
];
