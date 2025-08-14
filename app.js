var names = []
function attendence() {
    var inpt = document.getElementById('inpt1').value.toLowerCase();
    var inpt1 = document.getElementById('inpt1');
    names.push(inpt);
    alert('your attendence for being present is updated');
    inpt1.value = '';
};
function check() {
    var chk = document.getElementById('inpt2').value.toLowerCase();
    var chk1 = document.getElementById('inpt2');
    for(var i=0;i<names.length;i++){
        if (chk === names[i]) {
            alert('Your attendence is marked as present');
        }
        else{
            alert('your attendence is marked as absent');
        };
    }
    chk1.value = ''
}
