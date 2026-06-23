const { getDepots, getVehicles } = require("./api");
const maximizeImpact = require("./scheduler");

(async () => {

    const depots = await getDepots();
    const vehicles = await getVehicles();

    for (const depot of depots.depots) {

        const result = maximizeImpact(
            depot.MechanicHours,
            vehicles.vehicles
        );

        console.log(
            `Depot ${depot.ID} -> ${result}`
        );
    }

})();