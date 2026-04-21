import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Socket, Server } from 'socket.io';
import { MessagesService } from '../messages/messages.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
  transports: ["websocket", "polling"],
})
export class ChatGateway
  implements OnGatewayConnection, OnGatewayDisconnect {

  @WebSocketServer()
  server: Server;

  constructor(
    private messagesService: MessagesService,
  ) { }

  handleConnection(client: Socket) {
    console.log('Client connected:', client.id);
  }


  handleDisconnect(client: Socket) {
    console.log('Client disconnected:', client.id);
  }

  @SubscribeMessage('join_room')
  handleJoinRoom(
    @MessageBody() data: { room: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(data.room);
    console.log(`Client ${client.id} joined room ${data.room}`);
  }

  @SubscribeMessage('send_message')
  async handleMessage(
    @MessageBody() data: { message: string; room?: string },
    @ConnectedSocket() client: Socket,
  ) {
    // 💾 Save to DB
    const savedMessage = await this.messagesService.create(
      data.message,
      client.id,
    );

    // 📡 Send to room OR all users
    if (data.room) {
      this.server.to(data.room).emit('receive_message', savedMessage);
    } else {
      this.server.emit('receive_message', savedMessage);
    }
  }
}