const EStatusName = (id) => {
    switch (id) {
        case 1: { return "Completed" }
        case 2: { return "Pending" }
    }
}

const EStatusGetAll = [
    { Id: 1, Name: "Completed" },
    { Id: 2, Name: "Not Completed" },
]



export { EStatusName, EStatusGetAll }