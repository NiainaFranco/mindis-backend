import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { GetOrderQueryDto } from './dto/get-order-query.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('order')
@UseGuards(AuthGuard('jwt'))
export class OrderController {
    constructor(private orderService: OrderService){

    }

    @Post("/create")
    async createOrder(@Body() order: CreateOrderDto){
        const createdOrder = await this.orderService.createOrder({
            contact: order.contact,
            location: order.location,
            name: order.name,
            dueDate: order.dueDate,
            products: order.products
        })
        return createdOrder;
    }
    
    @Patch("/update")
    async updateOrder(@Body() order: UpdateOrderDto){
        const updatedOrder = await this.orderService.updateOrder({
            id: order.id,
            contact: order.contact,
            location: order.location,
            dueDate: order.dueDate,
            name: order.name
        })
        return updatedOrder;
    }

    @Get("/get-all")
    async getOrders(
        @Query() query: GetOrderQueryDto
    ){
        const foundOrders = await this.orderService.getOrders({
            contact: query.contact,
            name: query.name,
            page: query.page
        })

        return foundOrders
    }

    @Get("/get-one/:id")
    async getOrder(
        @Param('id') id: string
    ){
        const foundOrder = await this.orderService.getOrder({
            id: id
        })
        return foundOrder;
    }

    @Delete("/delete/:id")
    async deleteOrder(
        @Param('id') id: string
    ){
        const deletedOrder = await this.orderService.flagOrderAsDeleted({
            id: id
        })
        return deletedOrder;
    }
    
    @Post("/mark-has-delivered/:id")
    async markOrderAsDelivered(
        @Param('id') id: string
    ){
        const deliveredOrder = await this.orderService.flagOrderAsDelivered({
            id: id
        })
        return deliveredOrder;
    }
}
