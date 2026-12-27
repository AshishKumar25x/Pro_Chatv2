import socket,math,threading

PORT=5000

def server():
    s=socket.socket()
    s.setsockopt(socket.SOL_SOCKET,socket.SO_REUSEADDR,1)
    s.bind(('127.0.0.1',PORT)); s.listen(1)
    c,_=s.accept()
    while True:
        d=c.recv(1024).decode().split()
        if not d: break
        if d[0]=='echo': r=' '.join(d[1:])
        elif d[0]=='add': r=str(int(d[1])+int(d[2]))
        elif d[0]=='calc': r=str(eval(f"{d[1]}{d[3]}{d[2]}"))
        elif d[0]=='ascii': r=str(ord(d[1]))
        elif d[0]=='fact': r=str(math.factorial(int(d[1])))
        else: r="invalid"
        c.send(r.encode())

threading.Thread(target=server,daemon=True).start()

s=socket.socket(); s.connect(('127.0.0.1',PORT))
while True:
    msg=input(">> ")
    s.send(msg.encode())
    print("Ans:",s.recv(1024).decode())