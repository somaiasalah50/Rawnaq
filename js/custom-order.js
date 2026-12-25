
document.addEventListener("DOMContentLoaded", function () {

    const products = {
        bag: {
            name: "شنطة كروشيه",
            drawing: "bag"
        },
        scarf: {
            name: "كوفية",
            drawing: "scarf"
        },
        gloves: {
            name: "جوانتي",
            drawing: "gloves"
        },
        case: {
            name: "جراب سماعات",
            drawing: "case"
        },
        clothes: {
            name: "كارديجان",
            drawing: "clothes"
        },
        organizer: {
            name: "منظم كروشيه",
            drawing: "organizer"
        },
        coaster: {
            name: "قاعدة أكواب",
            drawing: "coaster"
        },
        socks: {
            name: "شرابات",
            drawing: "socks"
        }
    };
    const productMaterials = {
    bag: ["كليم", "مكرمية قطن", "سلسلة"],
    scarf: ["صوف"],
    gloves: ["صوف"],
    case: ["كليم", "قطن"],
    clothes: ["صوف"],
    organizer: ["كليم"],
    coaster: ["قطن", "أكريليك"],
    socks: ["صوف"]
};

    const colors = [
        { name: "أوف وايت", code: "#F5F0E6" },
    { name: "أبيض", code: "#FFFFFF" },
    { name: "بيج", code: "#D8C3A5" },
    { name: "جملي", code: "#B58B62" },
    { name: "بني", code: "#806653" },
    { name: "بني غامق", code: "#493329" },
    { name: "أسود", code: "#252525" },
    { name: "رمادي", code: "#929292" },
    { name: "أحمر", code: "#A83232" },
    { name: "نبيتي", code: "#722F43" },
    { name: "وردي", code: "#D99AA8" },
    { name: "موف", code: "#A88AB8" },
    { name: "لافندر", code: "#C5B5DF" },
    { name: "لبني", code: "#A8C9DC" },
    { name: "أزرق", code: "#4169A1" },
    { name: "كحلي", code: "#202D50" },
    { name: "أخضر فاتح", code: "#A8B99A" },
    { name: "زيتي", code: "#65734A" },
    { name: "أخضر غامق", code: "#315B46" },
    { name: "أصفر", code: "#E8C75A" },
    { name: "برتقالي", code: "#D98A45" }
    ];

    const params = new URLSearchParams(window.location.search);
    const productType = params.get("product");

    const product = products[productType];

    const productName = document.getElementById("productName");
    const productDrawing = document.getElementById("productDrawing");
    const colorOptions = document.getElementById("colorOptions");
    const selectedColor = document.getElementById("selectedColor");
    const addToOrder = document.getElementById("addToOrder");

    if (!product) {
        productName.textContent = "المنتج غير موجود";
        return;
    }

    productName.textContent = product.name;
    const materialOptions = document.getElementById("materialOptions");

productMaterials[productType].forEach(function(material) {
    const materialItem = document.createElement("span");

    materialItem.className = "material-item";
    materialItem.textContent = material;

    materialOptions.appendChild(materialItem);
});

    // عرض رسمة المنتج
    const drawings = {
    bag: `<svg viewBox="0 0 200 200">

    <!-- جسم الشنطة -->
    <path class="product-body"
        d="M38 78 Q38 70 48 70 H152 Q162 70 162 80
        L155 155 Q154 165 143 165 H57 Q46 165 45 155 Z"
        fill="#D8C3A5"/>

    <!-- حواف الجسم -->
    <path class="product-outline"
        d="M38 78 Q38 70 48 70 H152 Q162 70 162 80
        L155 155 Q154 165 143 165 H57 Q46 165 45 155 Z"
        fill="none" stroke="#382820" stroke-width="5"/>

    <!-- المقبض -->
    <path class="product-outline"
        d="M72 75 V60 Q72 38 88 38 H112 Q128 38 128 60 V75"
        fill="none" stroke="#382820" stroke-width="6"
        stroke-linecap="round"/>

    <!-- تفاصيل الكروشيه -->
    <path class="product-detail"
        d="M49 95 Q100 100 151 95
        M48 115 Q100 120 149 115
        M47 135 Q100 140 147 135
        M46 153 Q100 158 146 153"
        fill="none" stroke="#382820" stroke-width="2"/>

</svg>`,
 

        scarf: `<svg viewBox="0 0 200 200">
            <path d="M55 40 L145 40 L130 155 L40 155 Z
            M55 155 L45 175 M75 155 L70 175 M105 155 L100 175 M125 155 L130 175"
            fill="none" stroke="#382820" stroke-width="3"/>
        </svg>`,

        gloves: `<svg viewBox="0 0 200 200">
            <path d="M65 155 L55 85 Q55 70 65 70 Q75 70 75 85
            L80 110 L80 45 Q80 30 90 30 Q100 30 100 45
            L100 105 L105 40 Q105 25 115 25 Q125 25 125 40
            L125 110 L130 55 Q130 40 140 40 Q150 40 150 55
            L145 140 Q140 165 115 165 H85 Q70 165 65 155 Z"
            fill="none" stroke="#382820" stroke-width="3"/>
        </svg>`,

        case: `<svg viewBox="0 0 200 200">
            <path d="M55 65 Q100 40 145 65 L155 145 Q100 165 45 145 Z"
            fill="none" stroke="#382820" stroke-width="3"/>
        </svg>`,

        clothes: `<svg viewBox="0 0 200 200">
            <path d="M75 35 L45 50 L20 105 L45 120 L60 90
            L60 175 L140 175 L140 90 L155 120 L180 105
            L155 50 L125 35 Q100 60 75 35 Z
            M100 60 V175 M75 35 L100 60 L125 35"
            fill="none" stroke="#382820" stroke-width="3"/>
        </svg>`,

        organizer: `<svg viewBox="0 0 200 200">
            <path d="M45 75 Q100 95 155 75 L145 145 Q100 165 55 145 Z
            M45 75 Q100 55 155 75"
            fill="none" stroke="#382820" stroke-width="3"/>
        </svg>`,

        coaster: `<svg viewBox="0 0 200 200">
            <ellipse cx="100" cy="100" rx="65" ry="35"
            fill="none" stroke="#382820" stroke-width="3"/>
            <ellipse cx="100" cy="100" rx="48" ry="24"
            fill="none" stroke="#382820" stroke-width="2"/>
        </svg>`,

        socks: `<svg viewBox="0 0 200 200">
            <path d="M45 35 H85 V110 Q85 130 110 135
            Q130 140 125 160 Q120 175 90 165
            L50 150 Q35 140 45 120 Z
            M115 35 H155 V110 Q155 130 175 135
            Q190 145 180 160 Q170 175 145 165
            L120 150 Q105 140 115 120 Z"
            fill="none" stroke="#382820" stroke-width="3"/>
        </svg>`
    };

    productDrawing.innerHTML = drawings[product.drawing];

    // عرض الألوان
    colors.forEach(function (color) {

        const colorButton = document.createElement("button");

        colorButton.type = "button";
        colorButton.className = "color-circle";
        colorButton.style.backgroundColor = color.code;
        colorButton.title = color.name;

   colorButton.addEventListener("click", function () {

    document.querySelectorAll(".color-circle").forEach(btn => {
        btn.classList.remove("selected");
    });

    colorButton.classList.add("selected");
    selectedColor.textContent = color.name;

   const drawing = productDrawing.querySelector("svg");

if (drawing) {
    drawing.querySelectorAll(".product-body").forEach(shape => {
        shape.setAttribute("fill", color.code);
    });

    drawing.querySelectorAll(".product-outline").forEach(shape => {
        shape.setAttribute("stroke", "#382820");
    });

    drawing.querySelectorAll(".product-detail").forEach(shape => {
        shape.setAttribute("stroke", "#382820");
    });
}

   
});

        colorOptions.appendChild(colorButton);
    });

    // تأكيد التصميم
    addToOrder.addEventListener("click", function () {

        if (selectedColor.textContent === "لم يتم الاختيار") {
            alert("من فضلك اختاري لون القطعة أولاً");
            return;
        }

        alert("تم اختيار " + product.name +
            "\nاللون: " + selectedColor.textContent +
            "\nالكمية: " + document.getElementById("quantity").value);
    });

});
