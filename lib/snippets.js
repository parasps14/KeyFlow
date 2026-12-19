// Indentation is stripped so each line is typed from its first character; press Enter at the end of every line.
const n = s => s.trim().split('\n').map(l => l.trim()).join('\n');
export const SNIPPETS = [
  {id: 'sel', lang: 'Pseudocode', title: 'Selection Sort', desc: 'Find the minimum of the unsorted part and swap it to the front.', code: n(String.raw`
Selection_sort(A, n)
{
for (i = 0; i < n; i++)
{
min = i;
for (j = i + 1; j < n; j++)
if (A[j] < A[min]) min = j;
swap(A[i], A[min]);
}
}`)},
  {id: 'bub', lang: 'Pseudocode', title: 'Bubble Sort', desc: 'Repeatedly swap adjacent elements that are out of order.', code: n(String.raw`
BubbleSort(A, n)
{
for (i = n - 1; i > 0; i--)
for (j = 0; j < i; j++)
if (A[j] > A[j+1])
{
temp = A[j];
A[j] = A[j+1];
A[j+1] = temp;
}
}`)},
  {id: 'seqc', lang: 'C', title: 'Sequential (Linear) Search', desc: 'Scan the list from the start until the item is found.', code: n(String.raw`
#include<stdio.h>
int SeqSearch(int arr[], int n, int x)
{
int i = 0;
while (i < n)
{
if (arr[i] == x)
return i;
i++;
}
return -1;
}
int main()
{
int a[] = {10, 20, 80, 30, 60, 50, 109, 100, 110, 190, 120, 40};
int i, x;
printf("Enter a search item x: ");
scanf("%d", &x);
i = SeqSearch(a, 12, x);
if (i < 0)
printf("%d Not found in the list", x);
else
printf("%d Found in index position %d of list", x, i);
return 0;
}`)},
  {id: 'binc', lang: 'C', title: 'Binary Search (Iterative)', desc: 'Halve the search range of a sorted array with a loop.', code: n(String.raw`
#include<stdio.h>
int BinarySearch(int arr[], int n, int x)
{
int low = 0, high = n - 1, mid;
while (low <= high)
{
mid = (low + high) / 2;
if (arr[mid] == x)
return mid;
else if (x < arr[mid])
high = mid - 1;
else
low = mid + 1;
}
return -1;
}
int main()
{
int a[] = {10, 20, 30, 40, 50, 60, 80, 100, 110, 120, 190};
int i, x;
printf("Enter a search item x: ");
scanf("%d", &x);
i = BinarySearch(a, 11, x);
if (i < 0)
printf("%d Not found in the list", x);
else
printf("%d Found at index %d", x, i);
return 0;
}`)},
  {id: 'binr', lang: 'C', title: 'Binary Search (Recursive)', desc: 'The same halving idea written as a recursive function.', code: n(String.raw`
#include<stdio.h>
int RBinSearch(int arr[], int low, int high, int x)
{
int mid;
if (low > high)
return -1;
mid = (low + high) / 2;
if (arr[mid] == x)
return mid;
if (x < arr[mid])
return RBinSearch(arr, low, mid - 1, x);
return RBinSearch(arr, mid + 1, high, x);
}
int main()
{
int a[] = {5, 15, 25, 35, 45, 55, 65, 75};
int x = 45;
int i = RBinSearch(a, 0, 7, x);
if (i < 0)
printf("%d Not found", x);
else
printf("%d Found at index %d", x, i);
return 0;
}`)},
  {id: 'seqcpp', lang: 'C++', title: 'Sequential Search (C++)', desc: 'Linear search using cin and cout.', code: n(String.raw`
#include<iostream>
using namespace std;
int seqSearch(int arr[], int n, int x)
{
for (int i = 0; i < n; i++)
if (arr[i] == x)
return i;
return -1;
}
int main()
{
int a[] = {10, 20, 80, 30, 60, 50, 109, 100};
int x, i;
cout << "Enter a search item x: ";
cin >> x;
i = seqSearch(a, 8, x);
if (i < 0)
cout << x << " Not found in the list";
else
cout << x << " Found at index " << i;
return 0;
}`)},
  {id: 'bincpp', lang: 'C++', title: 'Binary Search (C++)', desc: 'Binary search on a sorted array using cin and cout.', code: n(String.raw`
#include<iostream>
using namespace std;
int binSearch(int arr[], int n, int x)
{
int low = 0, high = n - 1;
while (low <= high)
{
int mid = low + (high - low) / 2;
if (arr[mid] == x)
return mid;
if (arr[mid] < x)
low = mid + 1;
else
high = mid - 1;
}
return -1;
}
int main()
{
int a[] = {2, 4, 8, 16, 32, 64, 128};
int x;
cout << "Enter a search item x: ";
cin >> x;
int i = binSearch(a, 7, x);
if (i < 0)
cout << x << " Not found";
else
cout << x << " Found at index " << i;
return 0;
}`)},
{id: 'Caecc', lang: 'C', title: 'Caecer Cipher (C)', desc: ' Encrypt and Decrypt using ceaser Cipher.', code: n(String.raw`
#include <stdio.h>
#include <conio.h>
#include <string.h>
#include <stdlib.h>
void encryptText();
void decryptText();
int main() {
    int option;
    while(1) {
        printf("Options: (1-3)");
        printf("\n\n\t1.Encrypt\n\t2.Decrypt\n\t3.Exit");
        printf("\nEnter Option: ");
        scanf("%d", &option);
switch(option)        {
            case 1:
                encryptText();
                break;
            case 2:
                decryptText();
                break;
            case 3:
                exit(0);
                break;
            default:
                printf("Not valid option");
        }}
    return 0; }
void encryptText(){
    char plainText[20], cipherText[20];
    int key, i;


    getchar();
    printf("Enter plain text: ");
    gets(plainText);
    printf("Enter key: ");
    scanf("%d", &key);
    for(i = 0; i < strlen(plainText); i++) {
        if(plainText[i] >= 65 && plainText[i] <= 91) {
            cipherText[i] = ((plainText[i] + key - 65) % 26) + 65;
        }else if(plainText[i] >= 97 && plainText[i] <= 123)
        {
            cipherText[i] = ((plainText[i] + key - 97) % 26) + 97;
        } }
    cipherText[i] = '\0';
    printf("Encrypted Text: ");
    puts(cipherText);}
void decryptText(){
    char plainText[20], cipherText[20];
    int key, i;
    getchar();
    printf("Enter Cipher text: ");
    gets(cipherText);
    printf("Enter key: ");
    scanf("%d", &key);
    for(i = 0; i < strlen(cipherText); i++){
        if(cipherText[i] >= 65 && cipherText[i] <= 91){
            plainText[i] = ((cipherText[i] - key - 65) % 26) + 65;
        }else if(cipherText[i] >= 97 && cipherText[i] <= 123)
        {
            plainText[i] = ((cipherText[i] - key - 97) % 26) + 97;
        }}
    plainText[i] = '\0';
    printf("Decrypted Text: ");
    puts(plainText);
}
`)},
{id: 'Playc', lang: 'C', title: 'Playfair Cipher (C)', desc: ' Encrypt and Decrypt using PLayfair Cypher.', code: n(String.raw`
#include<stdio.h>
#include<conio.h>
#include<string.h>
#include <stdlib.h>
#include<ctype.h>
#define MX 5
void playfair(char ch1,char ch2, char key[MX][MX])
{
     int i,j,w,x,y,z;
     FILE *out;
if((out=fopen("cipher.txt","a+"))==NULL)
{
     printf("File Currupted.");
}
for(i=0;i<MX;i++)
{
     for(j=0;j<MX;j++)
     {
     if(ch1==key[i][j])
     {
     w=i;
     x=j;
     }
     else if(ch2==key[i][j])
     {
y=i;
z=j; }}}
//printf("%d%d %d%d",w,x,y,z);
if(w==y)
{
     x=(x+1)%5;z=(z+1)%5;
     printf("%c%c",key[w][x],key[y][z]);
     fprintf(out, "%c%c",key[w][x],key[y][z]);
}
else if(x==z)
{
     w=(w+1)%5;y=(y+1)%5;
     printf("%c%c",key[w][x],key[y][z]);
     fprintf(out, "%c%c",key[w][x],key[y][z]);
} else {
printf("%c%c",key[w][z],key[y][x]);
fprintf(out, "%c%c",key[w][z],key[y][x]);
}
fclose(out);
}
void main()
{
     int i,j,k=0,l,m=0,n;
     char key[MX][MX],keyminus[25],keystr[10],str[25]={0};
     char
     alpa[26]={'A','B','C','D','E','F','G','H','I','J','K','L'
     ,'M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'}
     ;
     printf("\nEnter key:");
     scanf("%s", keystr);
     printf("\nEnter the plain text:");
     scanf("%s", str);
     n=strlen(keystr);
     //convert the characters to uppertext
     for (i=0; i<n; i++)
     {
          if(keystr[i]=='j')keystr[i]='i';
          else if(keystr[i]=='J')keystr[i]='I';
          keystr[i] = toupper(keystr[i]);
     }
     //convert all the characters of plaintext  to uppertext
     for (i=0; i<strlen(str); i++)
     {
          if(str[i]=='j')str[i]='i';
          else if(str[i]=='J')str[i]='I';
          str[i] = toupper(str[i]);
     }
     j=0;
     for(i=0;i<26;i++)
     {
          for(k=0;k<n;k++)
          {
          if(keystr[k]==alpa[i])
          break;
          else if(alpa[i]=='J')
          break;
          }
          if(k==n)
          {
          keyminus[j]=alpa[i];j++;
          }
}
//construct key keymatrix
k=0;
for(i=0;i<MX;i++)
{
     for(j=0;j<MX;j++)
     {
     if(k<n)
     {
     key[i][j]=keystr[k];
     k++;}
     else
     {
     key[i][j]=keyminus[m];m++;
     }
     printf("%c  ",key[i][j]);
     }
     printf("\n");
}
printf("\n\nEntered text :%s\nCipher Text :",str);
for(i=0;i<strlen(str);i++)
{
if(str[i]=='J')str[i]='I';
if(str[i+1]=='\0')
playfair(str[i],'X',key);
else
{
if(str[i+1]=='J')str[i+1]='I';
if(str[i]==str[i+1])
playfair(str[i],'X',key);
else
{
playfair(str[i],str[i+1],key);i++;
}}
}
}
`)},
{id: 'DESj', lang: 'Java', title: 'DES & Multiclitative Inverse (Java)', desc: ' Implementation of DES.', code: n(String.raw`
import javax.swing.*;
import java.security.SecureRandom;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Random ;
class DES {
     byte[] skey = new byte[1000];
     String skeyString;
     static byte[] raw;
     String inputMessage,encryptedData,decryptedMessage;
public DES()
{
try
{
     generateSymmetricKey();
     inputMessage=JOptionPane.showInputDialog(null,"Enter message to encrypt");
     byte[] ibyte = inputMessage.getBytes();
     byte[] ebyte=encrypt(raw, ibyte);
     String encryptedData = new String(ebyte);
     System.out.println("Encrypted message "+encryptedData);
     JOptionPane.showMessageDialog(null,"Encrypted Data "+"\n"+encryptedData);
     byte[] dbyte= decrypt(raw,ebyte);
     String decryptedMessage = new String(dbyte);
     System.out.println("Decrypted message "+decryptedMessage);
     JOptionPane.showMessageDialog(null,"Decrypted Data "+"\n"+decryptedMessage);
}
catch(Exception e)
{
    System.out.println(e);
}
}
void generateSymmetricKey() {
    try {
         Random r = new Random();
         int num = r.nextInt(10000);
         String knum = String.valueOf(num);
         byte[] knumb = knum.getBytes();
         skey=getRawKey(knumb);
         skeyString = new String(skey);
         System.out.println("DES Symmetric key = "+skeyString);
    }
    catch(Exception e)
    {
         System.out.println(e);
    }
    }
    private static byte[] getRawKey(byte[] seed) throws Exception
    {
         KeyGenerator kgen = KeyGenerator.getInstance("DES");
         SecureRandom sr = SecureRandom.getInstance("SHA1PRNG");
         sr.setSeed(seed);
         kgen.init(56, sr);
         SecretKey skey = kgen.generateKey();
         raw = skey.getEncoded();
         return raw;
    }
    private static byte[] encrypt(byte[] raw, byte[] clear) throws
    Exception {
              SecretKeySpec skeySpec = new SecretKeySpec(raw,
              "DES");
              Cipher cipher = Cipher.getInstance("DES");
              cipher.init(Cipher.ENCRYPT_MODE, skeySpec);
              byte[] encrypted = cipher.doFinal(clear);
              return encrypted;
    }
    private static byte[] decrypt(byte[] raw, byte[] encrypted)
    throws Exception
    {
              SecretKeySpec skeySpec = new SecretKeySpec(raw,
              "DES");
              Cipher cipher = Cipher.getInstance("DES");
              cipher.init(Cipher.DECRYPT_MODE, skeySpec);
              byte[] decrypted = cipher.doFinal(encrypted);
              return decrypted;
    }
    public static void main(String args[]) {
        DES des = new DES();
    } }
`)}];
