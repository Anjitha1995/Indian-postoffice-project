let pincodeBtn = document.getElementById("pincode-search");

pincodeBtn.addEventListener("click", async () => {

    let pincode = document.getElementById("pincode-input").value.trim()
    let displayDiv = document.getElementById("pincode-results")
    let loader = document.getElementById("pincode-loader")

    displayDiv.innerHTML = ""

    // Validation
    if (!/^[0-9]{6}$/.test(pincode)) {
        displayDiv.innerHTML =
            `<div class="alert alert-warning">Enter valid 6 digit pincode</div>`
        return;
    }

    try {

        // Show loader
        loader.classList.remove("d-none")
        pincodeBtn.disabled = true;

        let response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`)
        let data = await response.json();

        if (data[0].Status === "Success") {

            let postoffices = data[0].PostOffice;

            let table = `
                <table class="table table-bordered table-hover">
                <thead class="table-dark">
                    <tr>
                        <th>Post Office</th>
                        <th>Pincode</th>
                        <th>District</th>
                        <th>State</th>
                        <th>Branch Type</th>
                        <th>Delivery Status</th>
                    </tr>
                </thead>
                <tbody>
            `;

            postoffices.forEach(po => {
                table += `
                    <tr>
                        <td>${po.Name}</td>
                        <td>${po.Pincode}</td>
                        <td>${po.District}</td>
                        <td>${po.State}</td>
                        <td>${po.BranchType}</td>
                        <td>${po.DeliveryStatus === "Delivery" ? "Available" : "Not Available"}</td>
                    </tr>
                `;
            });

            table += `</tbody></table>`;

            displayDiv.innerHTML = table;

        } else {
            displayDiv.innerHTML =
                `<div class="alert alert-danger">No records found</div>`
        }

    } catch (error) {

        displayDiv.innerHTML =
            `<div class="alert alert-danger">Error fetching data</div>`
        console.log(error)

    } finally {

        loader.classList.add("d-none")
        pincodeBtn.disabled = false
        document.getElementById("pincode-input").value = ""

    }

});
let branchBtn = document.getElementById("branch-search");

branchBtn.addEventListener("click", async () => {

    let branchName = document.getElementById("branch-input").value.trim();
    let displayDiv = document.getElementById("branch-results");
    let loader = document.getElementById("branch-loader");

    displayDiv.innerHTML = "";

    // Validation
    if (branchName.length < 2) {
        displayDiv.innerHTML =
            `<div class="alert alert-warning">Enter valid branch name</div>`;
        return;
    }

    try {

        loader.classList.remove("d-none");
        branchBtn.disabled = true;

        let response = await fetch(
            `https://api.postalpincode.in/postoffice/${branchName}`
        );

        let data = await response.json();

        if (data[0].Status === "Success") {

            let postoffices = data[0].PostOffice;

            let table = `
                <table class="table table-bordered table-hover">
                <thead class="table-dark">
                    <tr>
                        <th>Post Office</th>
                        <th>Pincode</th>
                        <th>District</th>
                        <th>State</th>
                        <th>Branch Type</th>
                        <th>Delivery Status</th>
                    </tr>
                </thead>
                <tbody>
            `;

            postoffices.forEach(po => {
                table += `
                    <tr>
                        <td>${po.Name}</td>
                        <td>${po.Pincode}</td>
                        <td>${po.District}</td>
                        <td>${po.State}</td>
                        <td>${po.BranchType}</td>
                        <td>${po.DeliveryStatus === "Delivery" ? "Available" : "Not Available"}</td>
                    </tr>
                `;
            });

            table += `</tbody></table>`;

            displayDiv.innerHTML = table;

        } else {
            displayDiv.innerHTML =
                `<div class="alert alert-danger">No branch found</div>`;
        }

    } catch (error) {

        displayDiv.innerHTML =
            `<div class="alert alert-danger">Error fetching data</div>`;
        console.log(error);

    } finally {

        loader.classList.add("d-none");
        branchBtn.disabled = false;
        document.getElementById("branch-input").value = ""
        

    }

});

