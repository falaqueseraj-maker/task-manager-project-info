const storeAuth = (val) => {
    localStorage.setItem("taskManager", JSON.stringify(val))
}

const getAuth = () => {
    return JSON.parse(localStorage.getItem("taskManager"))
}

const clearAuth = () => {
    localStorage.clear("taskManager")
}

export { storeAuth, getAuth, clearAuth }