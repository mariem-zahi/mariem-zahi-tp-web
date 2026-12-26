
        // 1. Définir les unités de chaque catégorie

        const units = {

            length: {
                "Meter (m)": 1,
                "Kilometer (km)": 1000,
                "Centimeter (cm)": 0.01,
                "Millimeter (mm)": 0.001
            },

            mass: {
                "Kilogram (kg)": 1,
                "Gram (g)": 0.001,
                "Milligram (mg)": 0.000001,
                "Ton (t)": 1000
            },

            temperature: {
                "Celsius (°C)": "C",
                "Fahrenheit (°F)": "F",
                "Kelvin (K)": "K"
            }

        };


        // 2. Récupérer les éléments HTML

        const category = document.getElementById("category");
        const fromUnit = document.getElementById("fromUnit");
        const toUnit = document.getElementById("toUnit");
        const valueInput = document.getElementById("value");
        const resultValue = document.getElementById("resultValue");
        const error = document.getElementById("error");


        // 3. Remplir les listes des unités

        function updateUnits() {

            const selectedCategory = category.value;

            const options = Object.keys(units[selectedCategory]);

            fromUnit.innerHTML = "";
            toUnit.innerHTML = "";

            options.forEach(unit => {

                const option1 = document.createElement("option");
                option1.value = unit;
                option1.textContent = unit;

                const option2 = document.createElement("option");
                option2.value = unit;
                option2.textContent = unit;

                fromUnit.appendChild(option1);
                toUnit.appendChild(option2);

            });

            // Choisir des unités différentes par défaut

            if (options.length > 1) {
                toUnit.selectedIndex = 1;
            }

            resultValue.textContent = "0";
            error.textContent = "";

        }


        // 4. Fonction de conversion de température

        function convertTemperature(value, from, to) {

            let celsius;

            // Convertir d'abord en Celsius

            if (from === "C") {
                celsius = value;
            }

            else if (from === "F") {
                celsius = (value - 32) * 5 / 9;
            }

            else {
                celsius = value - 273.15;
            }


            // Convertir de Celsius vers l'unité finale

            if (to === "C") {
                return celsius;
            }

            else if (to === "F") {
                return (celsius * 9 / 5) + 32;
            }

            else {
                return celsius + 273.15;
            }

        }


        // 5. Fonction principale de conversion

        function convert() {

            const value = valueInput.value;

            const selectedCategory = category.value;

            const from = fromUnit.value;
            const to = toUnit.value;

            error.textContent = "";
            resultValue.textContent = "--";


            // Vérifier la valeur saisie

            if (value.trim() === "" || !Number.isFinite(Number(value))) {

                error.textContent = "Please enter a valid number!";
                return;

            }

            const number = Number(value);

            let result;


            // Vérifier si les unités sont identiques

            if (from === to) {

                result = number;

            }


            // Conversion de longueur et de masse

            else if (selectedCategory === "length" ||
                     selectedCategory === "mass") {

                const fromFactor = units[selectedCategory][from];

                const toFactor = units[selectedCategory][to];

                result = number * fromFactor / toFactor;

            }


            // Conversion de température

            else if (selectedCategory === "temperature") {

                const fromCode = units.temperature[from];

                const toCode = units.temperature[to];

                result = convertTemperature(
                    number,
                    fromCode,
                    toCode
                );

            }


            // Vérifier le résultat

            if (!Number.isFinite(result)) {

                error.textContent = "Conversion impossible!";
                return;

            }

            // Arrondir à 4 chiffres après la virgule

            resultValue.textContent =
                Number(result.toFixed(4)).toLocaleString("fr-FR");

        }


        // 6. Inverser les unités

        function swapUnits() {

            const temp = fromUnit.value;

            fromUnit.value = toUnit.value;

            toUnit.value = temp;

            if (valueInput.value.trim() !== "") {
                convert();
            }

        }


        // 7. Événements

        category.addEventListener("change", updateUnits);

        document.getElementById("convertBtn")
            .addEventListener("click", convert);

        document.getElementById("swapBtn")
            .addEventListener("click", swapUnits);


        // Conversion dynamique pendant la saisie

        valueInput.addEventListener("input", convert);

        fromUnit.addEventListener("change", convert);

        toUnit.addEventListener("change", convert);


        // Initialiser les unités au chargement

        updateUnits();
