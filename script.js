const ctx = document.getElementById("chart");

const chart = new Chart(ctx, {
    type: "doughnut",

    data: {
        labels: ["Positive", "Negative", "Neutral"],

        datasets: [{
            data: [30, 30, 40],

            backgroundColor: [
                "#00ff88",
                "#ff4d4d",
                "#ffd633"
            ],

            borderWidth: 0
        }]
    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                labels: {

                    color: "white",

                    font: {

                        size: 18
                    }
                }
            }
        }
    }
});



async function analyzeSentiment() {

    const text =
    document.getElementById(
        "tweetInput"
    ).value;

    const response =
    await fetch("/predict", {

        method: "POST",

        headers: {

            "Content-Type":
            "application/json"
        },

        body: JSON.stringify({
            text: text
        })
    });

    const data =
    await response.json();



    document.getElementById(
        "sentiment"
    ).innerHTML =
    data.sentiment;



    document.getElementById(
        "confidence"
    ).innerHTML =
    data.score + "%";



    // PIE CHART

    let positive = 0;
    let negative = 0;
    let neutral = 0;

    if (data.sentiment === "Positive") {

        positive = data.score;
        neutral = 100 - data.score;

    }

    else if (data.sentiment === "Negative") {

        negative = data.score;
        neutral = 100 - data.score;

    }

    else {

        neutral = data.score;

        positive =
        (100 - data.score) / 2;

        negative =
        (100 - data.score) / 2;
    }



    chart.data.datasets[0].data = [

        positive,

        negative,

        neutral
    ];

    chart.update();



    // RECENT ANALYSIS

    const recentList =
    document.getElementById(
        "recentList"
    );

    const item =
    document.createElement(
        "div"
    );

    item.className =
    "recentItem";

    item.innerHTML = `

        <h3>${data.sentiment}</h3>

        <p>
            Confidence:
            ${data.score}%
        </p>

        <p>
            ${text}
        </p>
    `;

    recentList.prepend(item);
}