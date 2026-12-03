#include <iostream>
using namespace std;

int calculator(int a, int b);

int main(){
    int calc = calculator(10,3);

    cout << calc << endl;
    return 0;
}

int calculator(int a, int b){
    a/b;
}