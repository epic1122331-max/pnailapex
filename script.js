window.addEventListener('message', function(event) {
    const data = event.data;
    const container = document.getElementById('container');
    const iframe = document.getElementById('panel-iframe');

    if (data.action === "openPanel") {
        container.style.display = "flex";
        iframe.src = data.url;
    } else if (data.action === "closePanel") {
        container.style.display = "none";
        iframe.src = "";
    }
});

document.getElementById('close-btn').addEventListener('click', function() {
    fetch(`https://${GetParentResourceName()}/close`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify({})
    });
});

// إغلاق عند ضغط مفتاح Escape
window.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
        document.getElementById('close-btn').click();
    }
});
