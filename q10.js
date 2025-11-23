function counter() {
    co=0
    return function() {
        co+=1
        return co
    }
}

const c = counter();
c();
c();
c();
