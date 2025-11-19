import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo, TodoDocument } from './todo.schema';

@Injectable()
export class AppService {
  constructor(@InjectModel(Todo.name) private todoModel: Model<TodoDocument>) {}

  async getData(): Promise<Todo[]> {
    return this.todoModel.find().exec();
  }

  async create(title: string): Promise<Todo> {
    const newTodo = new this.todoModel({ title });
    return newTodo.save();
  }

  async delete(id: string): Promise<Todo> {
    return this.todoModel.findByIdAndDelete(id).exec();
  }

  async toggle(id: string): Promise<Todo> {
    const todo = await this.todoModel.findById(id).exec();
    todo.completed = !todo.completed;
    return todo.save();
  }
}
