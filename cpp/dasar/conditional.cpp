#include <iostream>
using namespace std;

int main(){
    int age = 18;

    if(age >= 18){
        cout << "you're adult"<< endl;
    } else if (age < 18){
        cout << "you're minor" << endl;
    }

    return 0;
}