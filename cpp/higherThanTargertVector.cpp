#include <iostream>
#include <vector>
using namespace std;

class Solution {
    public:
        int higherThanTargetVector(const vector<int>& nums, int target){
            int countHigherThanTarget = 0;
            for(int num: nums){
                cout << "current num: " << num << endl;
                if(num > target) countHigherThanTarget++;
            }
            return countHigherThanTarget;
        };
};

int main(){
    Solution solution;

    cout << solution.higherThanTargetVector({4,3,7,2,9,1}, 5);

    return 0;
}