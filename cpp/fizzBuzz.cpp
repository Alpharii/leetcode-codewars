#include <iostream>
using namespace std;

class Solution{
    public:
        int fizzBuzz(int limit){
            for(int i = 1; i <= limit; i++){
                if(i % 3 == 0 && i % 5 == 0){
                    cout << "Number: " << i << " FizzBuzz" << endl;
                } else if (i % 3 == 0) {
                    cout << "Number: " << i << " Fizz" << endl;
                } else if (i % 5 == 0) {
                    cout << "Number: " << i << " Buzz" << endl;
                } else {
                    cout << "Number: " << i << endl;
                }
            }

            return 0;
        }
};

int main(){
    Solution solution;

    cout << solution.fizzBuzz(10) << endl;
    cout << solution.fizzBuzz(30) << endl;

    return 0;
}