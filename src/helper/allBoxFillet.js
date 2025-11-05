function allBoxFillet(squares){
    const isFilled=squares.find((itm)=>itm===null)
    if(isFilled){
        return false
    }else{
        return true
    }
}

export default allBoxFillet