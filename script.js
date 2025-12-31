var qrText = document.querySelector('#qrText');
var btnAction = document.querySelector('#btn-action');
var qrCode = document.querySelector('#qr-code');

btnAction.addEventListener('click', () => {
    if(qrText.value ==='' ) {
        alert('Please enter a text or URL or name');
        return
    }
    qrCode.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrText.value}`;
});
