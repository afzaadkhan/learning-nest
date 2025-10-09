import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' }, // allow all clients during dev
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private users: Record<string, string> = {}; // socket.id -> username map

  // when a user connects
  handleConnection(client: Socket) {
    console.log(`🟢 ${client.id} connected`);
    this.users[client.id] = `User-${client.id.slice(0, 5)}`;

    // tell everyone that a new user joined
    this.server.emit('userJoined', {
      name: this.users[client.id],
    });
  }

  // when a user disconnects
  handleDisconnect(client: Socket) {
    console.log(`🔴 ${client.id} disconnected`);
    const username = this.users[client.id];
    delete this.users[client.id];

    this.server.emit('userLeft', { name: username });
  }

  // when someone sends a message
  @SubscribeMessage('message')
  handleMessage(
    @MessageBody() message: string,
    @ConnectedSocket() client: Socket,
  ) {
    const sender = this.users[client.id];
    console.log(`💬 ${sender}: ${message}`);

    // send the message to all connected users
    this.server.emit('message', {
      sender,
      text: message,
      time: new Date().toLocaleTimeString(),
    });
  }
}
