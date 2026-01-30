import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../../../ticket.service';
import { Ticket } from '../../../ticket.model';

@Component({
    selector: 'app-ticket-create-modal',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './ticket-create-modal.component.html',
})
export class TicketCreateModalComponent {
    @Output() close = new EventEmitter<void>();
    @Output() saved = new EventEmitter<void>();

    ticket: Ticket = {
        title: '',
        status: 'pending'
    };
    isLoading = false;

    constructor(private ticketService: TicketService) { }

    onSubmit() {
        this.isLoading = true;
        this.ticketService.createTicket(this.ticket).subscribe({
            next: () => {
                this.isLoading = false;
                this.saved.emit();
                this.close.emit();
            },
            error: (err) => {
                console.error(err);
                this.isLoading = false;
            }
        });
    }

    onCancel() {
        this.close.emit();
    }
}
