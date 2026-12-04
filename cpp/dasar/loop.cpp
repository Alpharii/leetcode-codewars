#include <iostream>
#include <vector>
using namespace std;

int main(){
    for(int i = 0; i<5; i++){
        cout << "for loop ke: " << i << endl;
    }

    int i = 0;
    while (i < 5){
        cout << "while loop ke: " << i << endl;
        i++;
    }

    vector<int> nums = {10,20,30,40};
    for(int num: nums){
        cout << num << endl;
    }

    return 0;
}