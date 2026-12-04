#include <iostream>
#include <vector>

using namespace std;

void changeCopy(vector<int> nums){
    nums[0] = 100;
}

void changeReference(vector<int>& nums){
    nums[0] = 200;
}

int main(){
    vector<int> nums = {1,2,3};

    changeCopy(nums);
    cout << nums[0] << endl;

    changeReference(nums);
    cout << nums[0] << endl;

    return 0;
}