/**
 * WebRTC Streaming Client for Cloud Gaming
 * This module handles the WebRTC connection for streaming games
 */

class WebRTCStreamer {
    constructor() {
        this.peerConnection = null;
        this.dataChannel = null;
        this.localStream = null;
        this.remoteStream = null;
        this.configuration = {
            iceServers: [
                { urls: 'stun:stun.l.google.com:19302' },
                { urls: 'stun:stun1.l.google.com:19302' }
            ]
        };
    }

    /**
     * Initialize WebRTC connection for game streaming
     */
    async initConnection() {
        try {
            // Create peer connection
            this.peerConnection = new RTCPeerConnection(this.configuration);
            
            // Handle ICE candidates
            this.peerConnection.onicecandidate = (event) => {
                if (event.candidate) {
                    this.sendIceCandidate(event.candidate);
                }
            };
            
            // Handle connection state changes
            this.peerConnection.onconnectionstatechange = () => {
                console.log('Connection state:', this.peerConnection.connectionState);
                this.onConnectionStateChange(this.peerConnection.connectionState);
            };
            
            // Handle track events (for receiving video/audio streams)
            this.peerConnection.ontrack = (event) => {
                this.onRemoteTrack(event.track, event.streams[0]);
            };
            
            // Handle data channel
            this.peerConnection.ondatachannel = (event) => {
                this.setupDataChannel(event.channel);
            };
            
            return true;
        } catch (error) {
            console.error('Error initializing WebRTC connection:', error);
            return false;
        }
    }
    
    /**
     * Create offer for WebRTC connection
     */
    async createOffer() {
        try {
            if (!this.peerConnection) {
                await this.initConnection();
            }
            
            // Create data channel for game controls
            this.dataChannel = this.peerConnection.createDataChannel('gameControls');
            this.setupDataChannel(this.dataChannel);
            
            // Create offer
            const offer = await this.peerConnection.createOffer();
            await this.peerConnection.setLocalDescription(offer);
            
            // In a real implementation, you would send this offer to a signaling server
            console.log('Created offer:', offer);
            this.onOfferCreated(offer);
            
            return offer;
        } catch (error) {
            console.error('Error creating offer:', error);
            return null;
        }
    }
    
    /**
     * Handle received offer (when acting as answerer)
     */
    async handleOffer(offer) {
        try {
            if (!this.peerConnection) {
                await this.initConnection();
            }
            
            await this.peerConnection.setRemoteDescription(offer);
            const answer = await this.peerConnection.createAnswer();
            await this.peerConnection.setLocalDescription(answer);
            
            // In a real implementation, you would send this answer back to the offerer
            console.log('Created answer:', answer);
            this.onAnswerCreated(answer);
            
            return answer;
        } catch (error) {
            console.error('Error handling offer:', error);
            return null;
        }
    }
    
    /**
     * Handle received answer
     */
    async handleAnswer(answer) {
        try {
            await this.peerConnection.setRemoteDescription(answer);
            console.log('Set remote description (answer)');
            return true;
        } catch (error) {
            console.error('Error handling answer:', error);
            return false;
        }
    }
    
    /**
     * Handle received ICE candidate
     */
    async handleIceCandidate(candidate) {
        try {
            await this.peerConnection.addIceCandidate(candidate);
            console.log('Added ICE candidate');
            return true;
        } catch (error) {
            console.error('Error handling ICE candidate:', error);
            return false;
        }
    }
    
    /**
     * Send ICE candidate to remote peer
     */
    sendIceCandidate(candidate) {
        // In a real implementation, you would send this to a signaling server
        console.log('Sending ICE candidate:', candidate);
        this.onIceCandidate(candidate);
    }
    
    /**
     * Setup data channel for game controls
     */
    setupDataChannel(channel) {
        channel.onopen = () => {
            console.log('Data channel is open');
            this.onDataChannelOpen();
        };
        
        channel.onmessage = (event) => {
            console.log('Received message:', event.data);
            this.onDataChannelMessage(event.data);
        };
        
        channel.onclose = () => {
            console.log('Data channel is closed');
            this.onDataChannelClose();
        };
        
        channel.onerror = (error) => {
            console.error('Data channel error:', error);
            this.onDataChannelError(error);
        };
        
        this.dataChannel = channel;
    }
    
    /**
     * Send message through data channel
     */
    sendMessage(message) {
        if (this.dataChannel && this.dataChannel.readyState === 'open') {
            this.dataChannel.send(message);
            return true;
        }
        return false;
    }
    
    /**
     * Handle remote track (video/audio stream)
     */
    onRemoteTrack(track, stream) {
        console.log('Received remote track:', track);
        // In a real implementation, you would attach this to a video element
    }
    
    /**
     * Close WebRTC connection
     */
    closeConnection() {
        if (this.dataChannel) {
            this.dataChannel.close();
        }
        if (this.peerConnection) {
            this.peerConnection.close();
        }
        console.log('WebRTC connection closed');
    }
    
    // Event handlers (to be overridden by user)
    onConnectionStateChange(state) {}
    onOfferCreated(offer) {}
    onAnswerCreated(answer) {}
    onIceCandidate(candidate) {}
    onDataChannelOpen() {}
    onDataChannelMessage(message) {}
    onDataChannelClose() {}
    onDataChannelError(error) {}
}

// Export for use in other modules
window.WebRTCStreamer = WebRTCStreamer;