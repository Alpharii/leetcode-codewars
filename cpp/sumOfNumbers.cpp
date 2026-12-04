#include <iostream>
using namespace std;

class Solution{
    public:
        int sumOfNumbers(int nums){
            int sum = 0;
            for (int i = 1; i <= nums; i++){
                sum += i;
            }

            return sum;
        }
};

int main(){
    Solution solution;

    cout << solution.sumOfNumbers(5) << endl;
    cout << solution.sumOfNumbers(10) << endl;

    return 0;
}