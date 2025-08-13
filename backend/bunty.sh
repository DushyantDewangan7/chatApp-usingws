#!/bin/sh
echo "starting the script"

ls -lh
# grep -i "hii" files.txt
# echo "hello" >> files.txt
# pwd
# echo $SECONDS

age=18

if [ $age -le 20 ]; then
    echo "you are 18"
else
    echo "you are not 18"
fi


# echo "Enter your age:"
# read age

# if [ "$age" -eq 18 ]; then
#     echo "you are 18"
# else
#     echo "you are not 18"
# fi

# netsh advfirewall firewall add rule name="BlockIP_In" dir=in action=block remoteip=204.141.42.226
# netsh advfirewall firewall add rule name="BlockIP_Out" dir=out action=block remoteip=204.141.42.226
# netsh advfirewall firewall delete rule name="BlockIP_In"
# netsh advfirewall firewall delete rule name="BlockIP_Out"
# netstat -rn 

# curl ifconfig.me

HOST="127.0.0.1"
PORT=41234
END=$((SECONDS+10))

while [ $SECONDS -lt $END ]; do
    MSG="Random-$RANDOM"
    echo "$MSG"
    echo -n "$MSG" | ncat -u $HOST $PORT
    sleep 0.01
done




# echo " ending the script"
