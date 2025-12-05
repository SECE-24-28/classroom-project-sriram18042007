document.getElementById("markBtn").addEventListener("click", function () {

    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);

    let total = m1 + m2 + m3;
    let average = total / 3;

    // PASS / FAIL logic
    let result;
    if (m1 < 35 || m2 < 35 || m3 < 35) {
        result = "FAIL ❌";
    } else {
        result = "PASS ✅";
    }

    alert(
        "Your Marks:\n" +
        "Subject 1: " + m1 + "\n" +
        "Subject 2: " + m2 + "\n" +
        "Subject 3: " + m3 + "\n\n" +
        "Total Marks: " + total + "\n" +
        "Average: " + average.toFixed(2) + "\n\n" +
        "Result: " + result
    );
});
