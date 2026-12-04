#include <iostream>
#include <string>
using namespace std;

class Solution{
    public:
        string isEvenOrOdd(int num){
            if(num % 2 == 0){
                return "even";
            } else {
                return "odd";
            }
        }
};

int main() {
    Solution solution;

    cout << solution.isEvenOrOdd(7) << endl;
    cout << solution.isEvenOrOdd(10) << endl;

    return 0;
}