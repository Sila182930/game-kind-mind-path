function csvCell(value) {
    const text = String(value ?? "");
    return '"' + text.replace(/"/g, '""') + '"';
}

function downloadCsv(fileName, headers, values) {
    const csv = "\ufeff" + headers.map(csvCell).join(",") + "\r\n" + values.map(csvCell).join(",");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

export function savePlayer() {
    downloadCsv(
        "game_save.csv",
        ["player_name", "gender", "updated_at"],
        [
            sessionStorage.getItem("playerName") || "",
            sessionStorage.getItem("playerGender") || "",
            new Date().toISOString()
        ]
    );
}

export function saveGame(data = {}) {
    downloadCsv("game_result.csv", Object.keys(data), Object.values(data));
}
