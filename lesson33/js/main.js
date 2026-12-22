function validation(){
  
    var name =document.getElementById('name').value;
    var age =document.getElementById('age').value;
    var city =document.getElementById('city').value;

    var validName = checkField('name',/^[A-Z-a-z]+$/.test(name))
    var validAge = checkField('age',/^[0-9]/.test(age))
    var validCity = checkField('city',city !=='')

    return validName && validAge && validCity

    
}




function checkField(id,isValid){

    if(isValid){
        document.getElementById(id+'_error').style.visibility='hidden'
        document.getElementById(id).style.visibility='hidden'
    }else{
         document.getElementById(id+'_error').style.visibility='show'
          document.getElementById(id).style.style.borderColor='red'
    }

    return isValid

}